import mongoose, { Schema, Document } from 'mongoose';

export interface IEvent extends Document {
  id?: string;
  title: string;
  description: string;
  date: string;
  location: string;
  banner?: string;
  imageUrl?: string;
  status: string;
  time?: string;
  category?: string;
  organizer?: string;
  registrationLink?: string;
  createdAt: Date;
}

const EventSchema: Schema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: '',
    },
    date: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    banner: {
      type: String,
      default: '',
    },
    imageUrl: {
      type: String,
      default: '',
    },
    status: {
      type: String,
      default: 'upcoming',
    },
    time: {
      type: String,
      default: '09:00 AM - 05:00 PM',
    },
    category: {
      type: String,
      default: 'Championship',
    },
    organizer: {
      type: String,
      default: 'FSKAI Technical Board',
    },
    registrationLink: {
      type: String,
      default: '/join',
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

export const Event = mongoose.models.Event || mongoose.model<IEvent>('Event', EventSchema);
