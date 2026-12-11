import crypto from 'crypto';
import fs from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';
import mongoose from 'mongoose';
import { isMongoConnected } from '../config/mongodb.js';
import type { MediaStorageProvider } from '../models/MediaAsset.js';

export const MAX_MEDIA_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB per image
const LOCAL_MEDIA_DIR = process.env.VERCEL
  ? path.resolve('/tmp', 'fskai-uploads', 'media')
  : path.resolve(process.cwd(), 'public', 'uploads', 'media');
const GRIDFS_BUCKET_NAME = 'fskai_media';

export interface ValidatedImageInfo {
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp' | 'image/gif';
  format: 'jpg' | 'png' | 'webp' | 'gif';
  extension: '.jpg' | '.png' | '.webp' | '.gif';
  width: number;
  height: number;
  bytes: number;
}

export interface StoredMediaResult {
  storageProvider: MediaStorageProvider;
  storagePublicId: string;
  url: string;
  optimizedUrl: string;
  thumbnailUrl: string;
  width: number;
  height: number;
  bytes: number;
  format: string;
  mimeType: string;
}

export interface CloudinaryConfig {
  cloudName: string;
  apiKey: string;
  apiSecret: string;
}

export function getCloudinaryConfig(): CloudinaryConfig | null {
  const cloudinaryUrl = process.env.CLOUDINARY_URL?.trim();
  if (cloudinaryUrl && cloudinaryUrl.startsWith('cloudinary://')) {
    try {
      const parsed = new URL(cloudinaryUrl);
      const cloudName = parsed.hostname?.trim();
      const apiKey = decodeURIComponent(parsed.username || '').trim();
      const apiSecret = decodeURIComponent(parsed.password || '').trim();
      if (cloudName && apiKey && apiSecret) {
        return { cloudName, apiKey, apiSecret };
      }
    } catch {
      // Fall through to individual env vars
    }
  }

  const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim();
  const apiKey = process.env.CLOUDINARY_API_KEY?.trim();
  const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim();

  if (cloudName && apiKey && apiSecret) {
    return { cloudName, apiKey, apiSecret };
  }

  return null;
}

export function getActiveStorageInfo() {
  const cloudinary = getCloudinaryConfig();
  if (cloudinary) {
    return {
      provider: 'cloudinary' as MediaStorageProvider,
      label: 'Cloudinary Cloud CDN',
      isCloudPermanent: true,
      cloudinaryConfigured: true,
      mongoGridFsAvailable: isMongoConnected(),
      missingRecommendedSecrets: [] as string[],
    };
  }

  if (isMongoConnected()) {
    return {
      provider: 'mongodb_gridfs' as MediaStorageProvider,
      label: 'MongoDB Atlas GridFS (Cloud)',
      isCloudPermanent: true,
      cloudinaryConfigured: false,
      mongoGridFsAvailable: true,
      missingRecommendedSecrets: [
        'CLOUDINARY_CLOUD_NAME',
        'CLOUDINARY_API_KEY',
        'CLOUDINARY_API_SECRET',
      ],
    };
  }

  return {
    provider: 'local_preview' as MediaStorageProvider,
    label: 'Local Preview Storage (Configure Cloud Secrets for Production)',
    isCloudPermanent: false,
    cloudinaryConfigured: false,
    mongoGridFsAvailable: false,
    missingRecommendedSecrets: [
      'CLOUDINARY_CLOUD_NAME',
      'CLOUDINARY_API_KEY',
      'CLOUDINARY_API_SECRET',
      'MONGODB_URI',
    ],
  };
}

/**
 * Validate image content strictly using file magic bytes (never trusting only filename or MIME header)
 * and extract real pixel dimensions directly from binary headers.
 */
export function validateAndInspectImageBuffer(
  buffer: Buffer,
  declaredMime?: string
): ValidatedImageInfo {
  if (!Buffer.isBuffer(buffer) || buffer.length < 12) {
    throw new Error('Uploaded file is empty or too small to be a valid image.');
  }

  if (buffer.length > MAX_MEDIA_UPLOAD_BYTES) {
    throw new Error('Image exceeds the 10 MB maximum file size limit.');
  }

  // Block SVG/HTML/XML masquerading as images
  const headText = buffer.subarray(0, 64).toString('utf8').trimStart().toLowerCase();
  if (
    headText.startsWith('<svg') ||
    headText.startsWith('<?xml') ||
    headText.startsWith('<!doctype html') ||
    headText.startsWith('<html') ||
    headText.startsWith('<script')
  ) {
    throw new Error('SVG and HTML files are not permitted. Upload JPG, PNG, WEBP, or GIF images.');
  }

  // 1. PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    let width = 0;
    let height = 0;
    if (buffer.length >= 24 && buffer.toString('ascii', 12, 16) === 'IHDR') {
      width = buffer.readUInt32BE(16);
      height = buffer.readUInt32BE(20);
    }
    return {
      mimeType: 'image/png',
      format: 'png',
      extension: '.png',
      width,
      height,
      bytes: buffer.length,
    };
  }

  // 2. JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    const { width, height } = parseJpegDimensions(buffer);
    return {
      mimeType: 'image/jpeg',
      format: 'jpg',
      extension: '.jpg',
      width,
      height,
      bytes: buffer.length,
    };
  }

  // 3. WEBP: RIFF....WEBP
  if (
    buffer.toString('ascii', 0, 4) === 'RIFF' &&
    buffer.toString('ascii', 8, 12) === 'WEBP'
  ) {
    const { width, height } = parseWebpDimensions(buffer);
    return {
      mimeType: 'image/webp',
      format: 'webp',
      extension: '.webp',
      width,
      height,
      bytes: buffer.length,
    };
  }

  // 4. GIF: GIF87a or GIF89a
  const gifSig = buffer.toString('ascii', 0, 6);
  if (gifSig === 'GIF87a' || gifSig === 'GIF89a') {
    const width = buffer.readUInt16LE(6);
    const height = buffer.readUInt16LE(8);
    return {
      mimeType: 'image/gif',
      format: 'gif',
      extension: '.gif',
      width,
      height,
      bytes: buffer.length,
    };
  }

  throw new Error(
    `Unsupported or corrupted image file${declaredMime ? ` (${declaredMime})` : ''}. Allowed formats: JPG, JPEG, PNG, WEBP, GIF.`
  );
}

function parseJpegDimensions(buffer: Buffer): { width: number; height: number } {
  let offset = 2;
  while (offset + 9 < buffer.length) {
    if (buffer[offset] !== 0xff) {
      offset += 1;
      continue;
    }
    while (offset < buffer.length && buffer[offset] === 0xff) {
      offset += 1;
    }
    if (offset >= buffer.length) break;
    const marker = buffer[offset];
    offset += 1;

    // SOF markers (baseline, progressive, etc.)
    if (
      (marker >= 0xc0 && marker <= 0xc3) ||
      (marker >= 0xc5 && marker <= 0xc7) ||
      (marker >= 0xc9 && marker <= 0xcb) ||
      (marker >= 0xcd && marker <= 0xcf)
    ) {
      if (offset + 7 <= buffer.length) {
        const height = buffer.readUInt16BE(offset + 3);
        const width = buffer.readUInt16BE(offset + 5);
        return { width, height };
      }
      break;
    }

    if (marker === 0xd9 || marker === 0xda) break; // EOI or SOS
    if (offset + 2 > buffer.length) break;
    const segmentLength = buffer.readUInt16BE(offset);
    if (segmentLength < 2) break;
    offset += segmentLength;
  }
  return { width: 0, height: 0 };
}

function parseWebpDimensions(buffer: Buffer): { width: number; height: number } {
  if (buffer.length < 30) return { width: 0, height: 0 };
  const chunk = buffer.toString('ascii', 12, 16);
  if (chunk === 'VP8X' && buffer.length >= 30) {
    const width = 1 + buffer.readUIntLE(24, 3);
    const height = 1 + buffer.readUIntLE(27, 3);
    return { width, height };
  }
  if (chunk === 'VP8 ' && buffer.length >= 30) {
    const width = buffer.readUInt16LE(26) & 0x3fff;
    const height = buffer.readUInt16LE(28) & 0x3fff;
    return { width, height };
  }
  if (chunk === 'VP8L' && buffer.length >= 25) {
    const bits = buffer.readUInt32LE(21);
    const width = (bits & 0x3fff) + 1;
    const height = ((bits >> 14) & 0x3fff) + 1;
    return { width, height };
  }
  return { width: 0, height: 0 };
}

function signCloudinaryParams(params: Record<string, string>, apiSecret: string): string {
  const sorted = Object.keys(params)
    .filter((k) => params[k] !== undefined && params[k] !== '')
    .sort()
    .map((k) => `${k}=${params[k]}`)
    .join('&');
  return crypto.createHash('sha1').update(`${sorted}${apiSecret}`).digest('hex');
}

function buildCloudinaryTransformUrl(secureUrl: string, transformation: string): string {
  const marker = '/image/upload/';
  const idx = secureUrl.indexOf(marker);
  if (idx === -1) return secureUrl;
  return `${secureUrl.slice(0, idx + marker.length)}${transformation}/${secureUrl.slice(idx + marker.length)}`;
}

async function uploadToCloudinary(
  config: CloudinaryConfig,
  buffer: Buffer,
  info: ValidatedImageInfo,
  mediaId: string,
  version: number
): Promise<StoredMediaResult> {
  const timestamp = Math.floor(Date.now() / 1000).toString();
  const folder = 'fskai_media';
  const publicId = `${mediaId}_v${version}`;

  const paramsToSign: Record<string, string> = {
    folder,
    public_id: publicId,
    timestamp,
  };
  const signature = signCloudinaryParams(paramsToSign, config.apiSecret);

  const dataUri = `data:${info.mimeType};base64,${buffer.toString('base64')}`;
  const form = new FormData();
  form.append('file', dataUri);
  form.append('api_key', config.apiKey);
  form.append('timestamp', timestamp);
  form.append('folder', folder);
  form.append('public_id', publicId);
  form.append('signature', signature);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${encodeURIComponent(config.cloudName)}/image/upload`,
    {
      method: 'POST',
      body: form,
    }
  );

  const result: any = await response.json().catch(() => ({}));
  if (!response.ok || !result?.secure_url) {
    throw new Error(
      result?.error?.message || `Cloudinary upload failed with HTTP ${response.status}`
    );
  }

  const secureUrl: string = result.secure_url;
  const optimizedUrl = buildCloudinaryTransformUrl(secureUrl, 'f_auto,q_auto:good,w_1920,c_limit');
  const thumbnailUrl = buildCloudinaryTransformUrl(secureUrl, 'f_auto,q_auto,w_520,h_360,c_fill,g_auto');

  return {
    storageProvider: 'cloudinary',
    storagePublicId: String(result.public_id || `${folder}/${publicId}`),
    url: secureUrl,
    optimizedUrl,
    thumbnailUrl,
    width: Number(result.width || info.width || 0),
    height: Number(result.height || info.height || 0),
    bytes: Number(result.bytes || info.bytes),
    format: String(result.format || info.format),
    mimeType: info.mimeType,
  };
}

async function deleteFromCloudinary(config: CloudinaryConfig, publicId: string): Promise<void> {
  if (!publicId) return;
  const timestamp = Math.floor(Date.now() / 1000).toString();
  const signature = signCloudinaryParams(
    { invalidate: 'true', public_id: publicId, timestamp },
    config.apiSecret
  );

  const form = new FormData();
  form.append('public_id', publicId);
  form.append('invalidate', 'true');
  form.append('api_key', config.apiKey);
  form.append('timestamp', timestamp);
  form.append('signature', signature);

  await fetch(
    `https://api.cloudinary.com/v1_1/${encodeURIComponent(config.cloudName)}/image/destroy`,
    {
      method: 'POST',
      body: form,
    }
  ).catch((err) => {
    console.warn('[MediaStorage] Cloudinary destroy warning:', err?.message || err);
  });
}

function getGridFsBucket(): mongoose.mongo.GridFSBucket | null {
  if (!isMongoConnected() || !mongoose.connection.db) return null;
  return new mongoose.mongo.GridFSBucket(mongoose.connection.db, {
    bucketName: GRIDFS_BUCKET_NAME,
  });
}

async function uploadToGridFs(
  buffer: Buffer,
  info: ValidatedImageInfo,
  mediaId: string,
  version: number
): Promise<StoredMediaResult> {
  const bucket = getGridFsBucket();
  if (!bucket) {
    throw new Error('MongoDB GridFS bucket is unavailable.');
  }

  const filename = `${mediaId}_v${version}${info.extension}`;
  const fileId = await new Promise<string>((resolve, reject) => {
    const uploadStream = bucket.openUploadStream(filename, {
      metadata: {
        mediaId,
        version,
        mimeType: info.mimeType,
        width: info.width,
        height: info.height,
      },
    });
    uploadStream.on('error', reject);
    uploadStream.on('finish', () => resolve(uploadStream.id.toString()));
    uploadStream.end(buffer);
  });

  const versionedUrl = `/api/media/file/${encodeURIComponent(mediaId)}?v=${version}`;
  return {
    storageProvider: 'mongodb_gridfs',
    storagePublicId: fileId,
    url: versionedUrl,
    optimizedUrl: versionedUrl,
    thumbnailUrl: versionedUrl,
    width: info.width,
    height: info.height,
    bytes: info.bytes,
    format: info.format,
    mimeType: info.mimeType,
  };
}

async function deleteFromGridFs(fileId: string): Promise<void> {
  if (!fileId || !mongoose.Types.ObjectId.isValid(fileId)) return;
  const bucket = getGridFsBucket();
  if (!bucket) return;
  try {
    await bucket.delete(new mongoose.Types.ObjectId(fileId));
  } catch (err: any) {
    console.warn('[MediaStorage] GridFS delete notice:', err?.message || err);
  }
}

async function ensureLocalMediaDir(): Promise<void> {
  if (!existsSync(LOCAL_MEDIA_DIR)) {
    await fs.mkdir(LOCAL_MEDIA_DIR, { recursive: true });
  }
}

async function uploadToLocalPreview(
  buffer: Buffer,
  info: ValidatedImageInfo,
  mediaId: string,
  version: number
): Promise<StoredMediaResult> {
  await ensureLocalMediaDir();
  const safeName = `${mediaId.replace(/[^a-zA-Z0-9_-]/g, '')}_v${version}${info.extension}`;
  const resolved = path.resolve(LOCAL_MEDIA_DIR, safeName);
  if (!resolved.startsWith(LOCAL_MEDIA_DIR + path.sep)) {
    throw new Error('Invalid local media storage path.');
  }

  await fs.writeFile(resolved, buffer);
  const versionedUrl = `/api/media/file/${encodeURIComponent(mediaId)}?v=${version}`;

  return {
    storageProvider: 'local_preview',
    storagePublicId: safeName,
    url: versionedUrl,
    optimizedUrl: versionedUrl,
    thumbnailUrl: versionedUrl,
    width: info.width,
    height: info.height,
    bytes: info.bytes,
    format: info.format,
    mimeType: info.mimeType,
  };
}

async function deleteFromLocalPreview(filename: string): Promise<void> {
  if (!filename) return;
  const safeName = path.basename(filename);
  const resolved = path.resolve(LOCAL_MEDIA_DIR, safeName);
  if (!resolved.startsWith(LOCAL_MEDIA_DIR + path.sep)) return;
  try {
    await fs.unlink(resolved);
  } catch {
    // Already removed
  }
}

export async function storeMediaBinary(
  buffer: Buffer,
  info: ValidatedImageInfo,
  mediaId: string,
  version: number
): Promise<StoredMediaResult> {
  const cloudinary = getCloudinaryConfig();
  if (cloudinary) {
    return uploadToCloudinary(cloudinary, buffer, info, mediaId, version);
  }

  if (isMongoConnected()) {
    return uploadToGridFs(buffer, info, mediaId, version);
  }

  return uploadToLocalPreview(buffer, info, mediaId, version);
}

export async function deleteStoredMediaBinary(
  storageProvider: MediaStorageProvider,
  storagePublicId: string
): Promise<void> {
  if (!storagePublicId || storageProvider === 'external_seed') return;

  if (storageProvider === 'cloudinary') {
    const config = getCloudinaryConfig();
    if (config) {
      await deleteFromCloudinary(config, storagePublicId);
    }
    return;
  }

  if (storageProvider === 'mongodb_gridfs') {
    await deleteFromGridFs(storagePublicId);
    return;
  }

  if (storageProvider === 'local_preview') {
    await deleteFromLocalPreview(storagePublicId);
  }
}

export async function readStoredMediaBinary(
  storageProvider: MediaStorageProvider,
  storagePublicId: string
): Promise<Buffer | null> {
  if (!storagePublicId) return null;

  if (storageProvider === 'mongodb_gridfs') {
    const bucket = getGridFsBucket();
    if (!bucket || !mongoose.Types.ObjectId.isValid(storagePublicId)) return null;
    try {
      return await new Promise<Buffer>((resolve, reject) => {
        const chunks: Buffer[] = [];
        const stream = bucket.openDownloadStream(new mongoose.Types.ObjectId(storagePublicId));
        stream.on('data', (chunk) => chunks.push(Buffer.from(chunk)));
        stream.on('error', reject);
        stream.on('end', () => resolve(Buffer.concat(chunks)));
      });
    } catch {
      return null;
    }
  }

  if (storageProvider === 'local_preview') {
    const safeName = path.basename(storagePublicId);
    const resolved = path.resolve(LOCAL_MEDIA_DIR, safeName);
    if (!resolved.startsWith(LOCAL_MEDIA_DIR + path.sep)) return null;
    try {
      return await fs.readFile(resolved);
    } catch {
      return null;
    }
  }

  return null;
}
