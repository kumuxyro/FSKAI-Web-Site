import mongoose, { Schema, Document } from 'mongoose';

export interface IAnnouncement extends Document {
  id?: string;
  title: string;
  message: string;
  published: boolean;
  category?: string;
  priority?: string;
  status?: string;
  createdAt: Date;
}

const AnnouncementSchema: Schema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    message: {
      type: String,
      required: true,
    },
    published: {
      type: Boolean,
      default: true,
    },
    category: {
      type: String,
      default: 'General Notice',
    },
    priority: {
      type: String,
      default: 'normal',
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

export const Announcement =
  mongoose.models.Announcement || mongoose.model<IAnnouncement>('Announcement', AnnouncementSchema);
