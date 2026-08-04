import mongoose, { Schema, Document } from 'mongoose';

export interface IContact extends Document {
  id?: string;
  name?: string;
  fullName?: string;
  phone?: string;
  email?: string;
  subject?: string;
  message: string;
  type?: string;
  status?: string;
  createdAt: Date;
}

const ContactSchema: Schema = new Schema(
  {
    name: {
      type: String,
      trim: true,
      default: '',
    },
    fullName: {
      type: String,
      trim: true,
      default: '',
    },
    phone: {
      type: String,
      default: '',
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: '',
    },
    subject: {
      type: String,
      default: 'General Inquiry',
    },
    message: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      default: 'General Inquiry',
    },
    status: {
      type: String,
      default: 'new',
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
        ret.fullName = ret.fullName || ret.name;
        delete ret._id;
        delete ret.__v;
        return ret;
      },
    },
  }
);

export const Contact = mongoose.models.Contact || mongoose.model<IContact>('Contact', ContactSchema);
