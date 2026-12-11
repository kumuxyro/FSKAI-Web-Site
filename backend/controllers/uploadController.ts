import { Request, Response } from 'express';
import fs from 'fs/promises';
import existsSync from 'fs';
import path from 'path';

const UPLOADS_DIR = path.resolve(process.cwd(), 'public', 'uploads');
const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB

const ALLOWED_IMAGE_MIMES: Record<string, string> = {
  'image/png': '.png',
  'image/jpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/webp': '.webp',
  'image/gif': '.gif',
};

async function ensureUploadsDir() {
  if (!existsSync.existsSync(UPLOADS_DIR)) {
    await fs.mkdir(UPLOADS_DIR, { recursive: true });
  }
}

export const uploadImage = async (req: Request, res: Response) => {
  try {
    await ensureUploadsDir();

    const { filename, fileData } = req.body;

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
        error: 'Invalid image format. Only PNG, JPEG, WebP, and GIF images are allowed.',
      });
    }

    const mime = matches[1].toLowerCase();
    const ext = ALLOWED_IMAGE_MIMES[mime];
    if (!ext) {
      return res.status(400).json({
        success: false,
        error: 'Unsupported image type. Allowed formats: PNG, JPEG, WebP, GIF.',
      });
    }

    const buffer = Buffer.from(matches[2], 'base64');
    if (buffer.length === 0 || buffer.length > MAX_UPLOAD_BYTES) {
      return res.status(400).json({
        success: false,
        error: 'Image file size must be between 1 byte and 10 MB.',
      });
    }

    const baseName =
      typeof filename === 'string' && filename.trim()
        ? path.basename(filename).replace(/\.[^.]+$/, '').replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 64)
        : 'img';

    const uniqueFilename = `${baseName || 'img'}_${Date.now()}${ext}`;
    const resolvedTarget = path.resolve(UPLOADS_DIR, uniqueFilename);

    // Strict directory boundary verification
    if (!resolvedTarget.startsWith(UPLOADS_DIR + path.sep)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid upload path.',
      });
    }

    await fs.writeFile(resolvedTarget, buffer);

    const publicUrl = `/uploads/${uniqueFilename}`;

    return res.status(200).json({
      success: true,
      message: 'Image uploaded successfully.',
      url: publicUrl,
      filename: uniqueFilename,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: error.message || 'Failed to process image upload.',
    });
  }
};
