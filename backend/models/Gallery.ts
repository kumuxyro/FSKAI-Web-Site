import mongoose, { Schema, Document } from 'mongoose';

export interface IGallery extends Document {
  id?: string;
  title: string;
  imageUrl: string;
  category: string;
  caption?: string;
  photographer?: string;
  status: string;
  createdAt: Date;
}

const GallerySchema: Schema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    imageUrl: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      default: 'Kata Mastery',
    },
    caption: {
      type: String,
      default: '',
    },
    photographer: {
      type: String,
      default: 'FSKAI Media',
    },
    status: {
      type: String,
      default: 'published',
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform: (doc, ret: Record<string, any>) => {
        ret.id = ret._id ? ret._id.toString() : '';
        delete ret._id;
        delete ret.__v;
        return ret;
      },
    },
  }
);

export const Gallery = mongoose.models.Gallery || mongoose.model<IGallery>('Gallery', GallerySchema);
