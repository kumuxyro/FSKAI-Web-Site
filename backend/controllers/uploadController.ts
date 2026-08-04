import { Request, Response } from 'express';
import fs from 'fs/promises';
import existsSync from 'fs';
import path from 'path';

const UPLOADS_DIR = path.join(process.cwd(), 'public', 'uploads');

async function ensureUploadsDir() {
  if (!existsSync.existsSync(UPLOADS_DIR)) {
    await fs.mkdir(UPLOADS_DIR, { recursive: true });
  }
}

export const uploadImage = async (req: Request, res: Response) => {
  try {
    await ensureUploadsDir();

    const { filename, fileData } = req.body;

    if (!fileData) {
      return res.status(400).json({
        success: false,
        error: 'No image data provided. Expected base64 image data in fileData parameter.',
      });
    }

    // Extract base64 format
    const matches = fileData.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
    let buffer: Buffer;
    let ext = '.png';

    if (matches && matches.length === 3) {
      const mime = matches[1];
      if (mime.includes('jpeg') || mime.includes('jpg')) ext = '.jpg';
      else if (mime.includes('webp')) ext = '.webp';
      else if (mime.includes('gif')) ext = '.gif';
      else ext = '.png';

      buffer = Buffer.from(matches[2], 'base64');
    } else {
      // Direct raw base64
      buffer = Buffer.from(fileData, 'base64');
    }

    const sanitizedName = filename
      ? filename.replace(/[^a-zA-Z0-9_-]/g, '_')
      : 'img';
    const uniqueFilename = `${sanitizedName}_${Date.now()}${ext}`;
    const targetPath = path.join(UPLOADS_DIR, uniqueFilename);

    await fs.writeFile(targetPath, buffer);

    const publicUrl = `/uploads/${uniqueFilename}`;

    return res.status(200).json({
      success: true,
      message: 'Image uploaded and stored locally successfully.',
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
