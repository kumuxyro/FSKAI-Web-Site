import crypto from 'crypto';
import path from 'path';
import { Request, Response, NextFunction } from 'express';
import multer from 'multer';
import { AuthenticatedRequest } from '../middleware/auth.js';
import {
  WEBSITE_MEDIA_SLOTS,
  WEBSITE_MEDIA_SLOT_MAP,
  MEDIA_CATEGORIES,
  isValidMediaSlotKey,
} from '../constants/mediaSlots.js';
import {
  MAX_MEDIA_UPLOAD_BYTES,
  validateAndInspectImageBuffer,
  storeMediaBinary,
  deleteStoredMediaBinary,
  readStoredMediaBinary,
  getActiveStorageInfo,
} from '../services/mediaStorageService.js';
import {
  listAllMediaAssets,
  findMediaById,
  createMediaAssetRecord,
  updateMediaAssetRecord,
  assignMediaToSlot,
  unassignMediaFromSlot,
  reorderMediaAssets,
  deleteMediaAssetRecord,
  buildPublishedSlotsPayload,
  MediaAssetRecord,
} from '../services/mediaRepository.js';
import { mediaRealtimeBus } from '../services/mediaRealtimeBus.js';
import { recordActivityLog } from '../utils/activityLogger.js';

// In-memory sliding window upload rate limiter (60 uploads / 15 minutes per admin or IP)
const uploadRateStore = new Map<string, number[]>();
const UPLOAD_WINDOW_MS = 15 * 60 * 1000;
const UPLOAD_MAX_REQUESTS = 60;

export const mediaUploadRateLimiter = (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  const key = req.user?.email || req.ip || 'anonymous';
  const now = Date.now();
  const timestamps = (uploadRateStore.get(key) || []).filter((t) => now - t < UPLOAD_WINDOW_MS);
  if (timestamps.length >= UPLOAD_MAX_REQUESTS) {
    return res.status(429).json({
      success: false,
      error: 'Upload rate limit reached. Please wait a few minutes before uploading more images.',
    });
  }
  timestamps.push(now);
  uploadRateStore.set(key, timestamps);
  return next();
};

const uploadMiddleware = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_MEDIA_UPLOAD_BYTES,
    files: 20,
  },
});

export const handleMultipartArrayUpload = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  uploadMiddleware.array('files', 20)(req, res, (err: any) => {
    if (err) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({
          success: false,
          error: 'One or more images exceed the 10 MB maximum file size limit.',
        });
      }
      if (err.code === 'LIMIT_FILE_COUNT') {
        return res.status(400).json({
          success: false,
          error: 'Maximum 20 images can be uploaded in a single batch.',
        });
      }
      return res.status(400).json({
        success: false,
        error: err.message || 'Invalid multipart upload request.',
      });
    }
    return next();
  });
};

export const handleMultipartSingleUpload = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  uploadMiddleware.single('file')(req, res, (err: any) => {
    if (err) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({
          success: false,
          error: 'Replacement image exceeds the 10 MB maximum file size limit.',
        });
      }
      return res.status(400).json({
        success: false,
        error: err.message || 'Invalid replacement file upload.',
      });
    }
    return next();
  });
};

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function parseTags(raw: unknown): string[] {
  if (Array.isArray(raw)) {
    return Array.from(
      new Set(raw.map((v) => sanitizeText(String(v), 40)).filter(Boolean))
    ).slice(0, 15);
  }
  if (typeof raw === 'string') {
    return Array.from(
      new Set(
        raw
          .split(',')
          .map((t) => t.trim().slice(0, 40))
          .filter(Boolean)
      )
    ).slice(0, 15);
  }
  return [];
}

function parseSectionSlots(raw: unknown): string[] {
  if (Array.isArray(raw)) {
    return Array.from(new Set(raw.map(String).filter(isValidMediaSlotKey)));
  }
  if (typeof raw === 'string' && raw.trim()) {
    return Array.from(
      new Set(
        raw
          .split(',')
          .map((s) => s.trim())
          .filter(isValidMediaSlotKey)
      )
    );
  }
  return [];
}

function deriveTitleFromFilename(filename: string): string {
  const base = filename
    .replace(/\.[^.]+$/, '')
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!base) return 'FSKAI Photograph';
  return base.charAt(0).toUpperCase() + base.slice(1, 140);
}

function actorFromReq(req: AuthenticatedRequest) {
  return {
    id: req.user?.id || '',
    name: req.user?.name || 'Administrator',
    email: req.user?.email || '',
  };
}

function enrichWithUsage(asset: MediaAssetRecord) {
  const usedInSlots = asset.sectionSlots
    .map((key) => WEBSITE_MEDIA_SLOT_MAP.get(key))
    .filter(Boolean)
    .map((slot) => ({
      key: slot!.key,
      label: slot!.label,
      page: slot!.page,
      mode: slot!.mode,
    }));

  return {
    ...asset,
    inUse: usedInSlots.length > 0,
    usedInSlots,
  };
}

// ==========================================
// PUBLIC MEDIA API & REAL-TIME SSE STREAM
// ==========================================

export const getPublicMedia = async (_req: Request, res: Response) => {
  try {
    const allAssets = await listAllMediaAssets();
    const { published, singleSlots, multiSlots } = buildPublishedSlotsPayload(allAssets);

    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
    return res.json({
      success: true,
      revision: mediaRealtimeBus.getRevision(),
      data: published.map((item) => ({
        id: item.mediaId,
        mediaId: item.mediaId,
        title: item.title,
        caption: item.caption,
        description: item.description,
        altText: item.altText,
        category: item.category,
        tags: item.tags,
        sectionSlots: item.sectionSlots,
        displayOrder: item.displayOrder,
        url: item.url,
        optimizedUrl: item.optimizedUrl || item.url,
        thumbnailUrl: item.thumbnailUrl || item.url,
        width: item.width,
        height: item.height,
        format: item.format,
        version: item.version,
        updatedAt: item.updatedAt,
      })),
      slots: singleSlots,
      collections: multiSlots,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: error?.message || 'Failed to fetch published website media.',
    });
  }
};

export const streamPublicMediaUpdates = (req: Request, res: Response) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');
  res.flushHeaders?.();

  const cleanup = mediaRealtimeBus.addClient(res);
  req.on('close', () => {
    cleanup();
  });
};

export const serveMediaFile = async (req: Request, res: Response) => {
  try {
    const mediaId = String(req.params.mediaId || '').trim();
    if (!/^[a-zA-Z0-9_-]{3,120}$/.test(mediaId)) {
      return res.status(400).json({ success: false, error: 'Invalid media identifier.' });
    }

    const asset = await findMediaById(mediaId);
    if (!asset) {
      return res.status(404).json({ success: false, error: 'Media asset not found.' });
    }

    // If hosted on Cloudinary or external URL, redirect safely
    if (
      (asset.storageProvider === 'cloudinary' || asset.storageProvider === 'external_seed') &&
      /^https?:\/\//i.test(asset.url)
    ) {
      return res.redirect(302, asset.optimizedUrl || asset.url);
    }

    const binary = await readStoredMediaBinary(asset.storageProvider, asset.storagePublicId);
    if (!binary) {
      return res.status(404).json({
        success: false,
        error: 'Stored image binary is unavailable.',
      });
    }

    res.setHeader('Content-Type', asset.mimeType || 'image/jpeg');
    res.setHeader('Content-Length', String(binary.length));
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cross-Origin-Resource-Policy', 'same-site');
    // Versioned URLs (?v=N) are safely cacheable; unversioned URLs revalidate
    if (req.query.v) {
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    } else {
      res.setHeader('Cache-Control', 'public, max-age=60, must-revalidate');
    }
    return res.status(200).send(binary);
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: error?.message || 'Failed to serve media file.',
    });
  }
};

// ==========================================
// PRIVATE ADMIN MEDIA MANAGEMENT APIS
// ==========================================

export const getAdminMediaList = async (req: AuthenticatedRequest, res: Response) => {
  try {
    let assets = await listAllMediaAssets();

    const search = sanitizeText(req.query.search, 120).toLowerCase();
    const category = sanitizeText(req.query.category, 80);
    const slot = sanitizeText(req.query.slot, 80);
    const visibility = sanitizeText(req.query.visibility, 30);
    const usage = sanitizeText(req.query.usage, 30); // all | in_use | unused
    const sortBy = sanitizeText(req.query.sortBy, 30) || 'createdAt';
    const sortOrder = req.query.sortOrder === 'asc' ? 1 : -1;

    if (category && category !== 'All' && category !== 'all') {
      assets = assets.filter((a) => a.category.toLowerCase() === category.toLowerCase());
    }
    if (slot && slot !== 'All' && slot !== 'all') {
      assets = assets.filter((a) => a.sectionSlots.includes(slot));
    }
    if (visibility && visibility !== 'all') {
      assets = assets.filter((a) => a.visibility === visibility);
    }
    if (usage === 'in_use') {
      assets = assets.filter((a) => a.sectionSlots.length > 0);
    } else if (usage === 'unused') {
      assets = assets.filter((a) => a.sectionSlots.length === 0);
    }
    if (search) {
      assets = assets.filter((a) => {
        const slotLabels = a.sectionSlots
          .map((s) => WEBSITE_MEDIA_SLOT_MAP.get(s)?.label || s)
          .join(' ')
          .toLowerCase();
        return (
          a.title.toLowerCase().includes(search) ||
          a.caption.toLowerCase().includes(search) ||
          a.description.toLowerCase().includes(search) ||
          a.altText.toLowerCase().includes(search) ||
          a.category.toLowerCase().includes(search) ||
          a.mediaId.toLowerCase().includes(search) ||
          a.originalFilename.toLowerCase().includes(search) ||
          slotLabels.includes(search) ||
          a.tags.some((t) => t.toLowerCase().includes(search))
        );
      });
    }

    assets.sort((a, b) => {
      if (sortBy === 'title') {
        return a.title.localeCompare(b.title) * sortOrder;
      }
      if (sortBy === 'bytes') {
        return (a.bytes - b.bytes) * sortOrder;
      }
      if (sortBy === 'displayOrder') {
        return (a.displayOrder - b.displayOrder) * sortOrder;
      }
      if (sortBy === 'updatedAt') {
        return a.updatedAt.localeCompare(b.updatedAt) * sortOrder;
      }
      return a.createdAt.localeCompare(b.createdAt) * sortOrder;
    });

    const page = Math.max(1, parseInt(String(req.query.page || '1'), 10) || 1);
    const limit = Math.min(200, Math.max(1, parseInt(String(req.query.limit || '100'), 10) || 100));
    const total = assets.length;
    const totalPages = Math.ceil(total / limit) || 1;
    const paginated = assets.slice((page - 1) * limit, page * limit).map(enrichWithUsage);

    return res.json({
      success: true,
      data: paginated,
      total,
      page,
      limit,
      totalPages,
      storage: getActiveStorageInfo(),
      categories: MEDIA_CATEGORIES,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: error?.message || 'Failed to load Media Library.',
    });
  }
};

export const getAdminMediaStats = async (_req: AuthenticatedRequest, res: Response) => {
  try {
    const assets = await listAllMediaAssets();
    const enriched = assets.map(enrichWithUsage);

    const totalImages = enriched.length;
    const uploadedCount = enriched.filter((a) => a.storageProvider !== 'external_seed').length;
    const inUseCount = enriched.filter((a) => a.inUse).length;
    const unusedCount = totalImages - inUseCount;
    const totalBytes = enriched.reduce((sum, a) => sum + (a.bytes || 0), 0);

    const recentlyUploaded = [...enriched]
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .slice(0, 6);

    const recentlyModified = [...enriched]
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
      .slice(0, 6);

    const categoryCounts: Record<string, number> = {};
    for (const item of enriched) {
      categoryCounts[item.category] = (categoryCounts[item.category] || 0) + 1;
    }

    return res.json({
      success: true,
      stats: {
        totalImages,
        uploadedCount,
        inUseCount,
        unusedCount,
        totalBytes,
        categoryCounts,
        totalWebsiteSlots: WEBSITE_MEDIA_SLOTS.length,
        recentlyUploaded,
        recentlyModified,
      },
      storage: getActiveStorageInfo(),
      revision: mediaRealtimeBus.getRevision(),
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: error?.message || 'Failed to compute Media Library statistics.',
    });
  }
};

export const getAdminMediaSlots = async (_req: AuthenticatedRequest, res: Response) => {
  try {
    const assets = await listAllMediaAssets();
    const slots = WEBSITE_MEDIA_SLOTS.map((slot) => {
      const assigned = assets
        .filter((a) => a.sectionSlots.includes(slot.key))
        .sort((a, b) => a.displayOrder - b.displayOrder || b.updatedAt.localeCompare(a.updatedAt))
        .map(enrichWithUsage);

      return {
        ...slot,
        assignedCount: assigned.length,
        assignedMedia: assigned,
      };
    });

    return res.json({
      success: true,
      data: slots,
      categories: MEDIA_CATEGORIES,
      storage: getActiveStorageInfo(),
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: error?.message || 'Failed to load website media slots.',
    });
  }
};

export const getAdminMediaById = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const asset = await findMediaById(req.params.id);
    if (!asset) {
      return res.status(404).json({ success: false, error: 'Media asset not found.' });
    }
    return res.json({
      success: true,
      data: enrichWithUsage(asset),
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: error?.message || 'Failed to load media asset details.',
    });
  }
};

export const uploadAdminMedia = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const files = (req.files as Express.Multer.File[]) || [];
    if (!files.length) {
      return res.status(400).json({
        success: false,
        error: 'Please select at least one image file to upload.',
      });
    }

    const baseCategory = sanitizeText(req.body?.category, 80) || 'Training Gallery';
    const baseCaption = sanitizeText(req.body?.caption, 500);
    const baseDescription = sanitizeText(req.body?.description, 2000);
    const baseAltText = sanitizeText(req.body?.altText, 300);
    const customTitle = sanitizeText(req.body?.title, 200);
    const visibilityRaw = sanitizeText(req.body?.visibility, 20);
    const visibility =
      visibilityRaw === 'hidden' || visibilityRaw === 'draft' ? visibilityRaw : 'published';
    const tags = parseTags(req.body?.tags);
    const sectionSlots = parseSectionSlots(req.body?.sectionSlots || req.body?.sectionSlot);
    const actor = actorFromReq(req);

    const createdAssets: ReturnType<typeof enrichWithUsage>[] = [];
    const failedFiles: { filename: string; error: string }[] = [];

    for (let i = 0; i < files.length; i += 1) {
      const file = files[i];
      try {
        const info = validateAndInspectImageBuffer(file.buffer, file.mimetype);
        const mediaId = `med_${crypto.randomUUID().replace(/-/g, '').slice(0, 16)}`;
        const stored = await storeMediaBinary(file.buffer, info, mediaId, 1);

        const title =
          files.length === 1 && customTitle
            ? customTitle
            : customTitle
            ? `${customTitle} (${i + 1})`
            : deriveTitleFromFilename(file.originalname || `image_${i + 1}`);

        const asset = await createMediaAssetRecord({
          mediaId,
          title,
          caption: baseCaption,
          description: baseDescription,
          altText: baseAltText || title,
          category: baseCategory,
          tags,
          sectionSlots,
          visibility,
          displayOrder: 0,
          url: stored.url,
          optimizedUrl: stored.optimizedUrl,
          thumbnailUrl: stored.thumbnailUrl,
          storageProvider: stored.storageProvider,
          storagePublicId: stored.storagePublicId,
          mimeType: stored.mimeType,
          format: stored.format,
          bytes: stored.bytes,
          width: stored.width,
          height: stored.height,
          originalFilename: path.basename(file.originalname || `${mediaId}.${stored.format}`).slice(0, 160),
          version: 1,
          uploadedBy: actor,
          updatedBy: actor,
        });

        createdAssets.push(enrichWithUsage(asset));

        await recordActivityLog({
          actionType: 'Upload Gallery Image',
          module: 'Media Library',
          description: `Uploaded image "${asset.title}" (${asset.format.toUpperCase()}, ${Math.max(1, Math.round(asset.bytes / 1024))} KB) to ${stored.storageProvider}`,
          affectedRecordId: asset.mediaId,
          newValue: {
            mediaId: asset.mediaId,
            title: asset.title,
            category: asset.category,
            sectionSlots: asset.sectionSlots,
            storageProvider: asset.storageProvider,
          },
          req,
        });
      } catch (fileErr: any) {
        failedFiles.push({
          filename: file.originalname || `file_${i + 1}`,
          error: fileErr?.message || 'Upload failed',
        });
      }
    }

    if (createdAssets.length === 0) {
      return res.status(400).json({
        success: false,
        error: failedFiles[0]?.error || 'No valid images could be uploaded.',
        failedFiles,
      });
    }

    const revision = mediaRealtimeBus.broadcast('media:uploaded', {
      mediaId: createdAssets[0].mediaId,
      affectedSlots: sectionSlots,
    });

    return res.status(201).json({
      success: true,
      message:
        createdAssets.length === 1
          ? `"${createdAssets[0].title}" uploaded and synchronized.`
          : `${createdAssets.length} images uploaded and synchronized.`,
      data: createdAssets,
      failedFiles,
      revision,
      storage: getActiveStorageInfo(),
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: error?.message || 'Failed to upload media.',
    });
  }
};

export const replaceAdminMediaFile = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const mediaId = String(req.params.id || '').trim();
    const existing = await findMediaById(mediaId);
    if (!existing) {
      return res.status(404).json({ success: false, error: 'Media asset not found.' });
    }

    const file = req.file;
    if (!file) {
      return res.status(400).json({
        success: false,
        error: 'Please select a replacement image file.',
      });
    }

    const info = validateAndInspectImageBuffer(file.buffer, file.mimetype);
    const nextVersion = (existing.version || 1) + 1;
    const stored = await storeMediaBinary(file.buffer, info, existing.mediaId, nextVersion);

    const oldProvider = existing.storageProvider;
    const oldPublicId = existing.storagePublicId;

    const updated = await updateMediaAssetRecord(existing.mediaId, {
      url: stored.url,
      optimizedUrl: stored.optimizedUrl,
      thumbnailUrl: stored.thumbnailUrl,
      storageProvider: stored.storageProvider,
      storagePublicId: stored.storagePublicId,
      mimeType: stored.mimeType,
      format: stored.format,
      bytes: stored.bytes,
      width: stored.width,
      height: stored.height,
      originalFilename: path
        .basename(file.originalname || existing.originalFilename || `${existing.mediaId}.${stored.format}`)
        .slice(0, 160),
      version: nextVersion,
      updatedBy: actorFromReq(req),
    });

    if (!updated) {
      // Clean up newly stored file if DB update failed
      await deleteStoredMediaBinary(stored.storageProvider, stored.storagePublicId);
      return res.status(500).json({ success: false, error: 'Failed to update media record.' });
    }

    // Safely delete old file binary after DB points to the new version
    if (oldPublicId && oldPublicId !== stored.storagePublicId) {
      await deleteStoredMediaBinary(oldProvider, oldPublicId);
    }

    await recordActivityLog({
      actionType: 'Replace Website Image',
      module: 'Media Library',
      description: `Replaced image "${updated.title}" (v${nextVersion}) across ${
        updated.sectionSlots.length > 0 ? updated.sectionSlots.join(', ') : 'Media Library'
      }`,
      affectedRecordId: updated.mediaId,
      oldValue: { url: existing.url, version: existing.version },
      newValue: { url: updated.url, version: updated.version, sectionSlots: updated.sectionSlots },
      req,
    });

    const revision = mediaRealtimeBus.broadcast('media:replaced', {
      mediaId: updated.mediaId,
      affectedSlots: updated.sectionSlots,
    });

    return res.json({
      success: true,
      message: `Image "${updated.title}" replaced and live website synchronized.`,
      data: enrichWithUsage(updated),
      revision,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      error: error?.message || 'Failed to replace image.',
    });
  }
};

export const updateAdminMediaDetails = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const mediaId = String(req.params.id || '').trim();
    const existing = await findMediaById(mediaId);
    if (!existing) {
      return res.status(404).json({ success: false, error: 'Media asset not found.' });
    }

    const updates: Partial<MediaAssetRecord> = {
      updatedBy: actorFromReq(req),
    };

    if (typeof req.body?.title === 'string' && req.body.title.trim()) {
      updates.title = sanitizeText(req.body.title, 200);
    }
    if (typeof req.body?.caption === 'string') {
      updates.caption = sanitizeText(req.body.caption, 500);
    }
    if (typeof req.body?.description === 'string') {
      updates.description = sanitizeText(req.body.description, 2000);
    }
    if (typeof req.body?.altText === 'string') {
      updates.altText = sanitizeText(req.body.altText, 300);
    }
    if (typeof req.body?.category === 'string' && req.body.category.trim()) {
      updates.category = sanitizeText(req.body.category, 80);
    }
    if (req.body?.tags !== undefined) {
      updates.tags = parseTags(req.body.tags);
    }
    if (
      req.body?.visibility === 'published' ||
      req.body?.visibility === 'hidden' ||
      req.body?.visibility === 'draft'
    ) {
      updates.visibility = req.body.visibility;
    }
    if (req.body?.displayOrder !== undefined && Number.isFinite(Number(req.body.displayOrder))) {
      updates.displayOrder = Math.max(0, Math.floor(Number(req.body.displayOrder)));
    }
    if (req.body?.sectionSlots !== undefined) {
      updates.sectionSlots = parseSectionSlots(req.body.sectionSlots);
    }

    const updated = await updateMediaAssetRecord(existing.mediaId, updates);
    if (!updated) {
      return res.status(404).json({ success: false, error: 'Media asset not found.' });
    }

    const affectedSlots = Array.from(
      new Set([...existing.sectionSlots, ...updated.sectionSlots])
    );

    await recordActivityLog({
      actionType: 'Edit Media Details',
      module: 'Media Library',
      description: `Updated details for "${updated.title}" (visibility: ${updated.visibility})`,
      affectedRecordId: updated.mediaId,
      oldValue: {
        title: existing.title,
        caption: existing.caption,
        altText: existing.altText,
        visibility: existing.visibility,
        sectionSlots: existing.sectionSlots,
      },
      newValue: {
        title: updated.title,
        caption: updated.caption,
        altText: updated.altText,
        visibility: updated.visibility,
        sectionSlots: updated.sectionSlots,
      },
      req,
    });

    const revision = mediaRealtimeBus.broadcast('media:updated', {
      mediaId: updated.mediaId,
      affectedSlots,
    });

    return res.json({
      success: true,
      message: 'Image details saved and published.',
      data: enrichWithUsage(updated),
      revision,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: error?.message || 'Failed to update image details.',
    });
  }
};

export const assignAdminMediaToSlot = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const slotKey = sanitizeText(req.body?.slotKey, 80);
    if (!isValidMediaSlotKey(slotKey)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid website section slot selected.',
      });
    }

    const mediaIds: string[] = Array.isArray(req.body?.mediaIds)
      ? req.body.mediaIds.map(String)
      : typeof req.body?.mediaId === 'string'
      ? [req.body.mediaId]
      : [];

    if (mediaIds.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Please select at least one image to assign to this section.',
      });
    }

    const assigned = await assignMediaToSlot(slotKey, mediaIds, actorFromReq(req));
    if (assigned.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Selected media asset was not found.',
      });
    }

    const slotDef = WEBSITE_MEDIA_SLOT_MAP.get(slotKey)!;
    await recordActivityLog({
      actionType: 'Assign Section Media',
      module: 'Media Library',
      description: `Assigned ${assigned.length} image(s) to "${slotDef.label}"`,
      affectedRecordId: assigned[0].mediaId,
      newValue: { slotKey, mediaIds: assigned.map((a) => a.mediaId) },
      req,
    });

    const revision = mediaRealtimeBus.broadcast('media:assigned', {
      mediaId: assigned[0].mediaId,
      affectedSlots: [slotKey],
    });

    return res.json({
      success: true,
      message: `Published to "${slotDef.label}" in real time.`,
      data: assigned.map(enrichWithUsage),
      revision,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      error: error?.message || 'Failed to assign image to website section.',
    });
  }
};

export const unassignAdminMediaFromSlot = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const slotKey = sanitizeText(req.body?.slotKey || req.query?.slotKey, 80);
    const mediaId = sanitizeText(req.body?.mediaId || req.query?.mediaId, 120);

    if (!isValidMediaSlotKey(slotKey) || !mediaId) {
      return res.status(400).json({
        success: false,
        error: 'Valid slotKey and mediaId are required.',
      });
    }

    const updated = await unassignMediaFromSlot(slotKey, mediaId, actorFromReq(req));
    if (!updated) {
      return res.status(404).json({ success: false, error: 'Media asset not found.' });
    }

    const slotDef = WEBSITE_MEDIA_SLOT_MAP.get(slotKey)!;
    await recordActivityLog({
      actionType: 'Unassign Section Media',
      module: 'Media Library',
      description: `Removed "${updated.title}" from "${slotDef.label}"`,
      affectedRecordId: updated.mediaId,
      req,
    });

    const revision = mediaRealtimeBus.broadcast('media:assigned', {
      mediaId: updated.mediaId,
      affectedSlots: [slotKey],
    });

    return res.json({
      success: true,
      message: `Removed from "${slotDef.label}".`,
      data: enrichWithUsage(updated),
      revision,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: error?.message || 'Failed to remove image from section.',
    });
  }
};

export const reorderAdminMedia = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const orderedMediaIds: string[] = Array.isArray(req.body?.orderedMediaIds)
      ? req.body.orderedMediaIds.map(String).filter(Boolean)
      : [];

    if (orderedMediaIds.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'orderedMediaIds array is required.',
      });
    }

    await reorderMediaAssets(orderedMediaIds, actorFromReq(req));

    await recordActivityLog({
      actionType: 'Reorder Gallery Media',
      module: 'Media Library',
      description: `Reordered ${orderedMediaIds.length} images${
        req.body?.slotKey ? ` in section "${req.body.slotKey}"` : ''
      }`,
      req,
    });

    const revision = mediaRealtimeBus.broadcast('media:reordered', {
      affectedSlots: req.body?.slotKey ? [String(req.body.slotKey)] : [],
    });

    return res.json({
      success: true,
      message: 'Image display order saved and published.',
      revision,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: error?.message || 'Failed to reorder images.',
    });
  }
};

export const deleteAdminMedia = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const mediaId = String(req.params.id || '').trim();
    const force = req.query.force === 'true' || req.body?.force === true;

    const existing = await findMediaById(mediaId);
    if (!existing) {
      return res.status(404).json({ success: false, error: 'Media asset not found.' });
    }

    const enriched = enrichWithUsage(existing);
    if (enriched.inUse && !force) {
      return res.status(409).json({
        success: false,
        requiresConfirmation: true,
        inUse: true,
        usedInSlots: enriched.usedInSlots,
        error: `This image is currently live on ${enriched.usedInSlots
          .map((s) => s.label)
          .join(', ')}. Confirm deletion to detach it safely and remove it from storage.`,
      });
    }

    await deleteStoredMediaBinary(existing.storageProvider, existing.storagePublicId);
    await deleteMediaAssetRecord(existing.mediaId);

    await recordActivityLog({
      actionType: 'Delete Gallery Image',
      module: 'Media Library',
      description: `Deleted image "${existing.title}" (${existing.mediaId})${
        enriched.inUse ? ` (detached from ${existing.sectionSlots.join(', ')})` : ''
      }`,
      affectedRecordId: existing.mediaId,
      oldValue: { title: existing.title, url: existing.url, sectionSlots: existing.sectionSlots },
      req,
    });

    const revision = mediaRealtimeBus.broadcast('media:deleted', {
      mediaId: existing.mediaId,
      affectedSlots: existing.sectionSlots,
    });

    return res.json({
      success: true,
      message: `"${existing.title}" deleted cleanly from library and storage.`,
      revision,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: error?.message || 'Failed to delete media asset.',
    });
  }
};

export const bulkDeleteAdminMedia = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const mediaIds: string[] = Array.isArray(req.body?.mediaIds)
      ? Array.from(new Set(req.body.mediaIds.map(String).filter(Boolean)))
      : [];
    const force = req.body?.force === true;

    if (mediaIds.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Select at least one image to delete.',
      });
    }

    const targets: MediaAssetRecord[] = [];
    for (const id of mediaIds) {
      const found = await findMediaById(id);
      if (found) targets.push(found);
    }

    const inUseItems = targets.map(enrichWithUsage).filter((item) => item.inUse);
    if (inUseItems.length > 0 && !force) {
      return res.status(409).json({
        success: false,
        requiresConfirmation: true,
        inUseCount: inUseItems.length,
        inUseItems: inUseItems.map((i) => ({
          mediaId: i.mediaId,
          title: i.title,
          usedInSlots: i.usedInSlots,
        })),
        error: `${inUseItems.length} selected image(s) are currently used on live website sections. Confirm bulk deletion to proceed safely.`,
      });
    }

    const affectedSlots = new Set<string>();
    for (const target of targets) {
      target.sectionSlots.forEach((s) => affectedSlots.add(s));
      await deleteStoredMediaBinary(target.storageProvider, target.storagePublicId);
      await deleteMediaAssetRecord(target.mediaId);
    }

    await recordActivityLog({
      actionType: 'Bulk Delete Media',
      module: 'Media Library',
      description: `Bulk deleted ${targets.length} image(s) from Media Library`,
      oldValue: { mediaIds: targets.map((t) => t.mediaId) },
      req,
    });

    const revision = mediaRealtimeBus.broadcast('media:deleted', {
      affectedSlots: Array.from(affectedSlots),
    });

    return res.json({
      success: true,
      deletedCount: targets.length,
      message: `${targets.length} image(s) deleted cleanly.`,
      revision,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: error?.message || 'Failed to bulk delete media assets.',
    });
  }
};
