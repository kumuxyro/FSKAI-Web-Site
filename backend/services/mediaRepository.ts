import fs from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';
import { isMongoConnected } from '../config/mongodb.js';
import { MediaAsset, MediaStorageProvider, MediaVisibility } from '../models/MediaAsset.js';
import {
  WEBSITE_MEDIA_SLOTS,
  WEBSITE_MEDIA_SLOT_MAP,
  isValidMediaSlotKey,
} from '../constants/mediaSlots.js';
import { dataStore } from '../store/jsonStore.js';

export interface MediaAssetRecord {
  id: string;
  mediaId: string;
  title: string;
  caption: string;
  description: string;
  altText: string;
  category: string;
  tags: string[];
  sectionSlots: string[];
  visibility: MediaVisibility;
  displayOrder: number;
  url: string;
  optimizedUrl: string;
  thumbnailUrl: string;
  storageProvider: MediaStorageProvider;
  storagePublicId: string;
  mimeType: string;
  format: string;
  bytes: number;
  width: number;
  height: number;
  originalFilename: string;
  version: number;
  uploadedBy?: { id?: string; name?: string; email?: string };
  updatedBy?: { id?: string; name?: string; email?: string };
  createdAt: string;
  updatedAt: string;
}

const DATA_DIR = process.env.VERCEL
  ? path.resolve('/tmp', 'fskai-data')
  : path.resolve(process.cwd(), 'backend', 'data');
const LOCAL_MEDIA_JSON = path.resolve(DATA_DIR, 'media_assets.json');

function buildInitialSeedAssets(): MediaAssetRecord[] {
  const now = new Date().toISOString();
  const singleSlotSeeds: MediaAssetRecord[] = WEBSITE_MEDIA_SLOTS.filter(
    (s) => s.mode === 'single'
  ).map((slot, index) => ({
    id: `med_seed_${slot.key}`,
    mediaId: `med_seed_${slot.key}`,
    title: slot.defaultTitle,
    caption: slot.defaultCaption,
    description: slot.description,
    altText: slot.defaultAlt,
    category: slot.category,
    tags: [slot.page, slot.category, 'FSKAI'],
    sectionSlots: [slot.key],
    visibility: 'published',
    displayOrder: index,
    url: slot.defaultUrl,
    optimizedUrl: slot.defaultUrl,
    thumbnailUrl: slot.defaultUrl,
    storageProvider: 'external_seed',
    storagePublicId: '',
    mimeType: slot.defaultUrl.endsWith('.svg') ? 'image/svg+xml' : 'image/jpeg',
    format: slot.defaultUrl.endsWith('.svg') ? 'svg' : 'jpg',
    bytes: 0,
    width: slot.defaultUrl.endsWith('.svg') ? 512 : 1920,
    height: slot.defaultUrl.endsWith('.svg') ? 512 : 1080,
    originalFilename: `${slot.key}.jpg`,
    version: 1,
    uploadedBy: { id: 'system', name: 'FSKAI System Seed', email: '' },
    updatedBy: { id: 'system', name: 'FSKAI System Seed', email: '' },
    createdAt: now,
    updatedAt: now,
  }));

  const multiGallerySeeds: MediaAssetRecord[] = [
    {
      id: 'med_seed_gallery_1',
      mediaId: 'med_seed_gallery_1',
      title: 'International WKF Kata Precision',
      caption: 'Authentic Shotokan Kata execution during FSKAI international demonstrations.',
      description: 'Featured training gallery photograph for homepage Media Preview and Training Gallery.',
      altText: 'FSKAI International WKF Kata Precision',
      category: 'Training Gallery',
      tags: ['Kata', 'WKF', 'Shotokan'],
      sectionSlots: ['training_gallery', 'master_gallery'],
      visibility: 'published',
      displayOrder: 0,
      url: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=1000',
      optimizedUrl: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=1000',
      thumbnailUrl: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=600',
      storageProvider: 'external_seed',
      storagePublicId: '',
      mimeType: 'image/jpeg',
      format: 'jpg',
      bytes: 0,
      width: 1000,
      height: 667,
      originalFilename: 'wkf_kata_precision.jpg',
      version: 1,
      uploadedBy: { id: 'system', name: 'FSKAI System Seed', email: '' },
      updatedBy: { id: 'system', name: 'FSKAI System Seed', email: '' },
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'med_seed_gallery_2',
      mediaId: 'med_seed_gallery_2',
      title: 'Elite Point Kumite Sparring',
      caption: 'High-speed point Kumite exchanges at the National Championship arena.',
      description: 'Championship sparring photograph featured across the FSKAI gallery.',
      altText: 'Elite Point Kumite Sparring',
      category: 'Championships',
      tags: ['Kumite', 'Championships', 'Sparring'],
      sectionSlots: ['training_gallery', 'championships_gallery'],
      visibility: 'published',
      displayOrder: 1,
      url: 'https://images.unsplash.com/photo-1509563882259-39533f417084?auto=format&fit=crop&q=80&w=1000',
      optimizedUrl: 'https://images.unsplash.com/photo-1509563882259-39533f417084?auto=format&fit=crop&q=80&w=1000',
      thumbnailUrl: 'https://images.unsplash.com/photo-1509563882259-39533f417084?auto=format&fit=crop&q=80&w=600',
      storageProvider: 'external_seed',
      storagePublicId: '',
      mimeType: 'image/jpeg',
      format: 'jpg',
      bytes: 0,
      width: 1000,
      height: 667,
      originalFilename: 'kumite_sparring.jpg',
      version: 1,
      uploadedBy: { id: 'system', name: 'FSKAI System Seed', email: '' },
      updatedBy: { id: 'system', name: 'FSKAI System Seed', email: '' },
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'med_seed_gallery_3',
      mediaId: 'med_seed_gallery_3',
      title: 'High-Speed Conditioning & Agility',
      caption: 'Intensive dojo athletic conditioning and black belt exam drills.',
      description: 'Dojo training and seminar highlight.',
      altText: 'High-Speed Conditioning & Agility',
      category: 'Training Programs',
      tags: ['Athletics', 'Conditioning', 'Dojo'],
      sectionSlots: ['training_gallery', 'master_gallery', 'programs_showcase'],
      visibility: 'published',
      displayOrder: 2,
      url: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=1000',
      optimizedUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=1000',
      thumbnailUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=600',
      storageProvider: 'external_seed',
      storagePublicId: '',
      mimeType: 'image/jpeg',
      format: 'jpg',
      bytes: 0,
      width: 1000,
      height: 667,
      originalFilename: 'conditioning_agility.jpg',
      version: 1,
      uploadedBy: { id: 'system', name: 'FSKAI System Seed', email: '' },
      updatedBy: { id: 'system', name: 'FSKAI System Seed', email: '' },
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'med_seed_gallery_4',
      mediaId: 'med_seed_gallery_4',
      title: 'Sensei Sunil Gavaskar Master Clinic',
      caption: 'Sensei Sunil Gavaskar leading an international Shotokan master seminar.',
      description: 'Master seminar and black belt grading clinic.',
      altText: 'Sensei Sunil Gavaskar Master Clinic',
      category: 'Events & Seminars',
      tags: ['Seminar', 'Sensei', 'Masterclass'],
      sectionSlots: ['training_gallery', 'master_gallery', 'events_gallery', 'student_achievements_gallery'],
      visibility: 'published',
      displayOrder: 3,
      url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1000',
      optimizedUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1000',
      thumbnailUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=600',
      storageProvider: 'external_seed',
      storagePublicId: '',
      mimeType: 'image/jpeg',
      format: 'jpg',
      bytes: 0,
      width: 1000,
      height: 667,
      originalFilename: 'sensei_master_clinic.jpg',
      version: 1,
      uploadedBy: { id: 'system', name: 'FSKAI System Seed', email: '' },
      updatedBy: { id: 'system', name: 'FSKAI System Seed', email: '' },
      createdAt: now,
      updatedAt: now,
    },
  ];

  return [...singleSlotSeeds, ...multiGallerySeeds];
}

function normalizeDoc(raw: any): MediaAssetRecord {
  const obj = typeof raw?.toJSON === 'function' ? raw.toJSON() : { ...raw };
  const mediaId = String(obj.mediaId || obj.id || obj._id || '');
  return {
    id: mediaId,
    mediaId,
    title: String(obj.title || 'Untitled Image'),
    caption: String(obj.caption || ''),
    description: String(obj.description || ''),
    altText: String(obj.altText || obj.title || 'FSKAI Photograph'),
    category: String(obj.category || 'Training Gallery'),
    tags: Array.isArray(obj.tags) ? obj.tags.map((t: any) => String(t)) : [],
    sectionSlots: Array.isArray(obj.sectionSlots)
      ? Array.from(new Set(obj.sectionSlots.map((s: any) => String(s)).filter(isValidMediaSlotKey)))
      : [],
    visibility:
      obj.visibility === 'hidden' || obj.visibility === 'draft' ? obj.visibility : 'published',
    displayOrder: Number.isFinite(Number(obj.displayOrder)) ? Number(obj.displayOrder) : 0,
    url: String(obj.url || ''),
    optimizedUrl: String(obj.optimizedUrl || obj.url || ''),
    thumbnailUrl: String(obj.thumbnailUrl || obj.optimizedUrl || obj.url || ''),
    storageProvider: (obj.storageProvider || 'local_preview') as MediaStorageProvider,
    storagePublicId: String(obj.storagePublicId || ''),
    mimeType: String(obj.mimeType || 'image/jpeg'),
    format: String(obj.format || 'jpg'),
    bytes: Number(obj.bytes || 0),
    width: Number(obj.width || 0),
    height: Number(obj.height || 0),
    originalFilename: String(obj.originalFilename || ''),
    version: Math.max(1, Number(obj.version || 1)),
    uploadedBy: obj.uploadedBy || { name: 'Administrator' },
    updatedBy: obj.updatedBy || { name: 'Administrator' },
    createdAt: obj.createdAt ? new Date(obj.createdAt).toISOString() : new Date().toISOString(),
    updatedAt: obj.updatedAt ? new Date(obj.updatedAt).toISOString() : new Date().toISOString(),
  };
}

async function readLocalAssets(): Promise<MediaAssetRecord[]> {
  if (!existsSync(DATA_DIR)) {
    await fs.mkdir(DATA_DIR, { recursive: true });
  }
  if (!existsSync(LOCAL_MEDIA_JSON)) {
    const seeds = buildInitialSeedAssets();
    await fs.writeFile(LOCAL_MEDIA_JSON, JSON.stringify(seeds, null, 2), 'utf-8');
    return seeds;
  }
  try {
    const content = await fs.readFile(LOCAL_MEDIA_JSON, 'utf-8');
    const parsed = JSON.parse(content);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      const seeds = buildInitialSeedAssets();
      await fs.writeFile(LOCAL_MEDIA_JSON, JSON.stringify(seeds, null, 2), 'utf-8');
      return seeds;
    }
    return parsed.map(normalizeDoc);
  } catch {
    const seeds = buildInitialSeedAssets();
    await fs.writeFile(LOCAL_MEDIA_JSON, JSON.stringify(seeds, null, 2), 'utf-8');
    return seeds;
  }
}

async function writeLocalAssets(assets: MediaAssetRecord[]): Promise<void> {
  if (!existsSync(DATA_DIR)) {
    await fs.mkdir(DATA_DIR, { recursive: true });
  }
  await fs.writeFile(LOCAL_MEDIA_JSON, JSON.stringify(assets, null, 2), 'utf-8');
}

export async function ensureMediaSeeded(): Promise<void> {
  if (isMongoConnected()) {
    const count = await MediaAsset.countDocuments();
    if (count === 0) {
      const seeds = buildInitialSeedAssets();
      await MediaAsset.insertMany(
        seeds.map(({ id: _id, ...rest }) => rest),
        { ordered: false }
      ).catch(() => {});
    }
    return;
  }
  await readLocalAssets();
}

export async function listAllMediaAssets(): Promise<MediaAssetRecord[]> {
  await ensureMediaSeeded();
  if (isMongoConnected()) {
    const docs = await MediaAsset.find({}).sort({ displayOrder: 1, createdAt: -1 });
    return docs.map(normalizeDoc);
  }
  return readLocalAssets();
}

export async function findMediaById(mediaId: string): Promise<MediaAssetRecord | null> {
  if (!mediaId) return null;
  await ensureMediaSeeded();
  if (isMongoConnected()) {
    const doc = await MediaAsset.findOne({ mediaId: String(mediaId) });
    return doc ? normalizeDoc(doc) : null;
  }
  const assets = await readLocalAssets();
  return assets.find((a) => a.mediaId === mediaId || a.id === mediaId) || null;
}

export async function createMediaAssetRecord(
  data: Omit<MediaAssetRecord, 'id' | 'createdAt' | 'updatedAt'>
): Promise<MediaAssetRecord> {
  await ensureMediaSeeded();

  // If assigned to any single-image slots, detach those slots from older assets first
  const validSlots = Array.from(new Set((data.sectionSlots || []).filter(isValidMediaSlotKey)));
  for (const slotKey of validSlots) {
    const slotDef = WEBSITE_MEDIA_SLOT_MAP.get(slotKey);
    if (slotDef?.mode === 'single') {
      await detachSlotFromOtherAssets(slotKey, data.mediaId);
    }
  }

  const now = new Date().toISOString();
  const record: MediaAssetRecord = {
    ...data,
    id: data.mediaId,
    sectionSlots: validSlots,
    createdAt: now,
    updatedAt: now,
  };

  if (isMongoConnected()) {
    const { id: _id, ...mongoPayload } = record;
    const created = await MediaAsset.create(mongoPayload);
    const normalized = normalizeDoc(created);
    await syncLinkedCmsRecordsForAsset(normalized);
    return normalized;
  }

  const assets = await readLocalAssets();
  assets.unshift(record);
  await writeLocalAssets(assets);
  await syncLinkedCmsRecordsForAsset(record);
  return record;
}

export async function updateMediaAssetRecord(
  mediaId: string,
  updates: Partial<Omit<MediaAssetRecord, 'id' | 'mediaId' | 'createdAt'>>
): Promise<MediaAssetRecord | null> {
  await ensureMediaSeeded();

  if (Array.isArray(updates.sectionSlots)) {
    const validSlots = Array.from(new Set(updates.sectionSlots.filter(isValidMediaSlotKey)));
    for (const slotKey of validSlots) {
      const slotDef = WEBSITE_MEDIA_SLOT_MAP.get(slotKey);
      if (slotDef?.mode === 'single') {
        await detachSlotFromOtherAssets(slotKey, mediaId);
      }
    }
    updates = { ...updates, sectionSlots: validSlots };
  }

  if (isMongoConnected()) {
    const updated = await MediaAsset.findOneAndUpdate(
      { mediaId: String(mediaId) },
      { $set: { ...updates } },
      { new: true }
    );
    if (!updated) return null;
    const normalized = normalizeDoc(updated);
    await syncLinkedCmsRecordsForAsset(normalized);
    return normalized;
  }

  const assets = await readLocalAssets();
  const idx = assets.findIndex((a) => a.mediaId === mediaId || a.id === mediaId);
  if (idx === -1) return null;

  const updated: MediaAssetRecord = {
    ...assets[idx],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  assets[idx] = updated;
  await writeLocalAssets(assets);
  await syncLinkedCmsRecordsForAsset(updated);
  return updated;
}

export async function detachSlotFromOtherAssets(
  slotKey: string,
  keepMediaId?: string
): Promise<void> {
  if (isMongoConnected()) {
    const filter: any = { sectionSlots: slotKey };
    if (keepMediaId) {
      filter.mediaId = { $ne: String(keepMediaId) };
    }
    await MediaAsset.updateMany(filter, { $pull: { sectionSlots: slotKey } });
    return;
  }

  const assets = await readLocalAssets();
  let changed = false;
  const next = assets.map((asset) => {
    if (asset.mediaId === keepMediaId) return asset;
    if (asset.sectionSlots.includes(slotKey)) {
      changed = true;
      return {
        ...asset,
        sectionSlots: asset.sectionSlots.filter((s) => s !== slotKey),
        updatedAt: new Date().toISOString(),
      };
    }
    return asset;
  });
  if (changed) {
    await writeLocalAssets(next);
  }
}

export async function assignMediaToSlot(
  slotKey: string,
  mediaIds: string[],
  actor?: { id?: string; name?: string; email?: string }
): Promise<MediaAssetRecord[]> {
  await ensureMediaSeeded();
  const slotDef = WEBSITE_MEDIA_SLOT_MAP.get(slotKey);
  if (!slotDef) {
    throw new Error(`Unknown website section slot: ${slotKey}`);
  }

  const uniqueIds = Array.from(new Set(mediaIds.map(String).filter(Boolean)));
  if (uniqueIds.length === 0) {
    throw new Error('Select at least one image to assign.');
  }

  const targetIds = slotDef.mode === 'single' ? [uniqueIds[0]] : uniqueIds;

  if (slotDef.mode === 'single') {
    await detachSlotFromOtherAssets(slotKey, targetIds[0]);
  }

  const updatedRecords: MediaAssetRecord[] = [];
  for (let i = 0; i < targetIds.length; i += 1) {
    const existing = await findMediaById(targetIds[i]);
    if (!existing) continue;
    const mergedSlots = Array.from(new Set([...existing.sectionSlots, slotKey]));
    const updated = await updateMediaAssetRecord(existing.mediaId, {
      sectionSlots: mergedSlots,
      visibility: 'published',
      ...(slotDef.mode === 'multiple' && existing.displayOrder === 0 ? { displayOrder: i } : {}),
      ...(actor ? { updatedBy: actor } : {}),
    });
    if (updated) updatedRecords.push(updated);
  }

  return updatedRecords;
}

export async function unassignMediaFromSlot(
  slotKey: string,
  mediaId: string,
  actor?: { id?: string; name?: string; email?: string }
): Promise<MediaAssetRecord | null> {
  const existing = await findMediaById(mediaId);
  if (!existing) return null;
  return updateMediaAssetRecord(existing.mediaId, {
    sectionSlots: existing.sectionSlots.filter((s) => s !== slotKey),
    ...(actor ? { updatedBy: actor } : {}),
  });
}

export async function reorderMediaAssets(
  orderedMediaIds: string[],
  actor?: { id?: string; name?: string; email?: string }
): Promise<void> {
  await ensureMediaSeeded();
  if (isMongoConnected()) {
    const bulkOps = orderedMediaIds.map((mediaId, index) => ({
      updateOne: {
        filter: { mediaId: String(mediaId) },
        update: {
          $set: {
            displayOrder: index,
            ...(actor ? { updatedBy: actor } : {}),
          },
        },
      },
    }));
    if (bulkOps.length > 0) {
      await MediaAsset.bulkWrite(bulkOps);
    }
    return;
  }

  const orderMap = new Map<string, number>(orderedMediaIds.map((id, idx) => [id, idx]));
  const assets = await readLocalAssets();
  const next = assets.map((asset) => {
    const newOrder = orderMap.get(asset.mediaId);
    if (newOrder === undefined) return asset;
    return {
      ...asset,
      displayOrder: newOrder,
      ...(actor ? { updatedBy: actor } : {}),
      updatedAt: new Date().toISOString(),
    };
  });
  await writeLocalAssets(next);
}

export async function deleteMediaAssetRecord(mediaId: string): Promise<boolean> {
  await ensureMediaSeeded();
  if (isMongoConnected()) {
    const res = await MediaAsset.deleteOne({ mediaId: String(mediaId) });
    return (res.deletedCount || 0) > 0;
  }
  const assets = await readLocalAssets();
  const filtered = assets.filter((a) => a.mediaId !== mediaId && a.id !== mediaId);
  if (filtered.length === assets.length) return false;
  await writeLocalAssets(filtered);
  return true;
}

/**
 * Keep legacy CMS tables synchronized when key single-image website slots change
 * (Hero Banner bgImage, Site Logo, Chief Instructor profile photo).
 */
async function syncLinkedCmsRecordsForAsset(asset: MediaAssetRecord): Promise<void> {
  if (asset.visibility !== 'published' || !asset.url) return;

  try {
    if (asset.sectionSlots.includes('site_logo')) {
      const currentSettings = await dataStore.getSingleData<any>('academy', {});
      await dataStore.saveSingleData('academy', {
        ...currentSettings,
        logoUrl: asset.optimizedUrl || asset.url,
      });
    }

    if (asset.sectionSlots.includes('home_discipline_hero')) {
      const banners = await dataStore.getSingleData<any[]>('hero_banners', []);
      if (Array.isArray(banners) && banners.length > 0) {
        const updatedBanners = banners.map((b, i) =>
          i === 0 ? { ...b, bgImage: asset.optimizedUrl || asset.url } : b
        );
        await dataStore.saveSingleData('hero_banners', updatedBanners);
      }
    }

    if (asset.sectionSlots.includes('sensei_profile_portrait')) {
      const { data: instructors } = await dataStore.find<any>('instructors', { limit: 50 });
      const sensei = instructors.find(
        (i: any) => typeof i?.name === 'string' && /sunil\s+gavaskar/i.test(i.name)
      );
      if (sensei?.id) {
        await dataStore.update('instructors', sensei.id, {
          image: asset.optimizedUrl || asset.url,
          imageUrl: asset.optimizedUrl || asset.url,
        });
      }
    }
  } catch (err) {
    console.warn('[MediaRepository] Linked CMS sync notice:', err);
  }
}

export function buildPublishedSlotsPayload(assets: MediaAssetRecord[]) {
  const published = assets
    .filter((a) => a.visibility === 'published' && a.url)
    .sort((a, b) => a.displayOrder - b.displayOrder || b.updatedAt.localeCompare(a.updatedAt));

  const singleSlots: Record<string, MediaAssetRecord> = {};
  const multiSlots: Record<string, MediaAssetRecord[]> = {};

  for (const slot of WEBSITE_MEDIA_SLOTS) {
    const matched = published.filter((a) => a.sectionSlots.includes(slot.key));
    if (slot.mode === 'single') {
      if (matched[0]) {
        singleSlots[slot.key] = matched[0];
      }
    } else {
      multiSlots[slot.key] = matched;
    }
  }

  return {
    published,
    singleSlots,
    multiSlots,
  };
}
