import mongoose, { Schema, Document } from 'mongoose';

export type MediaStorageProvider =
  | 'cloudinary'
  | 'mongodb_gridfs'
  | 'local_preview'
  | 'external_seed';

export type MediaVisibility = 'published' | 'hidden' | 'draft';

export interface IMediaAsset extends Document {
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
  uploadedBy?: {
    id?: string;
    name?: string;
    email?: string;
  };
  updatedBy?: {
    id?: string;
    name?: string;
    email?: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

const MediaAssetSchema: Schema = new Schema(
  {
    mediaId: {
      type: String,
      required: true,
      unique: true,
      index: true,
      trim: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },
    caption: {
      type: String,
      default: '',
      trim: true,
      maxlength: 500,
    },
    description: {
      type: String,
      default: '',
      trim: true,
      maxlength: 2000,
    },
    altText: {
      type: String,
      default: '',
      trim: true,
      maxlength: 300,
    },
    category: {
      type: String,
      default: 'Training Gallery',
      index: true,
      trim: true,
    },
    tags: {
      type: [String],
      default: [],
    },
    sectionSlots: {
      type: [String],
      default: [],
      index: true,
    },
    visibility: {
      type: String,
      enum: ['published', 'hidden', 'draft'],
      default: 'published',
      index: true,
    },
    displayOrder: {
      type: Number,
      default: 0,
      index: true,
    },
    url: {
      type: String,
      required: true,
      trim: true,
    },
    optimizedUrl: {
      type: String,
      default: '',
      trim: true,
    },
    thumbnailUrl: {
      type: String,
      default: '',
      trim: true,
    },
    storageProvider: {
      type: String,
      enum: ['cloudinary', 'mongodb_gridfs', 'local_preview', 'external_seed'],
      default: 'local_preview',
      index: true,
    },
    storagePublicId: {
      type: String,
      default: '',
      trim: true,
    },
    mimeType: {
      type: String,
      default: 'image/jpeg',
    },
    format: {
      type: String,
      default: 'jpg',
    },
    bytes: {
      type: Number,
      default: 0,
    },
    width: {
      type: Number,
      default: 0,
    },
    height: {
      type: Number,
      default: 0,
    },
    originalFilename: {
      type: String,
      default: '',
    },
    version: {
      type: Number,
      default: 1,
    },
    uploadedBy: {
      id: { type: String, default: '' },
      name: { type: String, default: 'Administrator' },
      email: { type: String, default: '' },
    },
    updatedBy: {
      id: { type: String, default: '' },
      name: { type: String, default: 'Administrator' },
      email: { type: String, default: '' },
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform: (_doc, ret: Record<string, any>) => {
        ret.id = ret.mediaId || (ret._id ? ret._id.toString() : '');
        delete ret._id;
        delete ret.__v;
        return ret;
      },
    },
  }
);

MediaAssetSchema.index({ createdAt: -1 });
MediaAssetSchema.index({ updatedAt: -1 });

export const MediaAsset: mongoose.Model<IMediaAsset> =
  (mongoose.models.MediaAsset as mongoose.Model<IMediaAsset>) ||
  mongoose.model<IMediaAsset>('MediaAsset', MediaAssetSchema);
