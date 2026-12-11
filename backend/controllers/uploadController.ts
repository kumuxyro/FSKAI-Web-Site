import crypto from 'crypto';
import path from 'path';
import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth.js';
import {
  validateAndInspectImageBuffer,
  storeMediaBinary,
  getActiveStorageInfo,
} from '../services/mediaStorageService.js';
import { createMediaAssetRecord } from '../services/mediaRepository.js';
import { mediaRealtimeBus } from '../services/mediaRealtimeBus.js';
import { recordActivityLog } from '../utils/activityLogger.js';

/**
 * Legacy base64 image upload endpoint upgraded to use the same magic-byte validation,
 * permanent cloud storage pipeline (Cloudinary / MongoDB GridFS / safe fallback),
 * and centralized MediaAsset registry.
 */
export const uploadImage = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { filename, fileData, category, title } = req.body || {};

    if (typeof fileData !== 'string' || !fileData) {
      return res.status(400).json({
        success: false,
        error: 'No image data provided. Expected base64 image data in fileData parameter.',
      });
    }

    const matches = fileData.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
    if (!matches || matches.length !== 3) {
      return res.status(400).json({
        success: false,
        error: 'Invalid image format. Only JPG, PNG, WebP, and GIF images are allowed.',
      });
    }

    const declaredMime = matches[1].toLowerCase();
    const buffer = Buffer.from(matches[2], 'base64');
    const info = validateAndInspectImageBuffer(buffer, declaredMime);

    const mediaId = `med_${crypto.randomUUID().replace(/-/g, '').slice(0, 16)}`;
    const stored = await storeMediaBinary(buffer, info, mediaId, 1);

    const cleanOriginal =
      typeof filename === 'string' && filename.trim()
        ? path.basename(filename).slice(0, 160)
        : `${mediaId}.${stored.format}`;
    const derivedTitle =
      typeof title === 'string' && title.trim()
        ? title.trim().slice(0, 200)
        : cleanOriginal.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim() || 'FSKAI Image';

    const asset = await createMediaAssetRecord({
      mediaId,
      title: derivedTitle,
      caption: '',
      description: '',
      altText: derivedTitle,
      category: typeof category === 'string' && category.trim() ? category.trim() : 'Other',
      tags: [],
      sectionSlots: [],
      visibility: 'published',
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
      originalFilename: cleanOriginal,
      version: 1,
      uploadedBy: {
        id: req.user?.id || '',
        name: req.user?.name || 'Administrator',
        email: req.user?.email || '',
      },
      updatedBy: {
        id: req.user?.id || '',
        name: req.user?.name || 'Administrator',
        email: req.user?.email || '',
      },
    });

    await recordActivityLog({
      actionType: 'Upload Gallery Image',
      module: 'Media Library',
      description: `Uploaded image "${asset.title}" via CMS uploader (${stored.storageProvider})`,
      affectedRecordId: asset.mediaId,
      req,
    });

    mediaRealtimeBus.broadcast('media:uploaded', { mediaId: asset.mediaId });

    return res.status(200).json({
      success: true,
      message: 'Image uploaded successfully.',
      url: asset.optimizedUrl || asset.url,
      mediaId: asset.mediaId,
      filename: cleanOriginal,
      storage: getActiveStorageInfo(),
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      error: error?.message || 'Failed to process image upload.',
    });
  }
};
