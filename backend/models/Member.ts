import mongoose, { Schema, Document } from 'mongoose';

export interface IMember extends Document {
  id?: string;
  fullName: string;
  phone: string;
  email?: string;
  division?: string;
  goals?: string;
  status: string;
  age?: number;
  beltRank?: string;
  preferredBranch?: string;
  program?: string;
  experienceYears?: number;
  notes?: string;
  createdAt: Date;
}

const MemberSchema: Schema = new Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: '',
    },
    division: {
      type: String,
      default: 'Junior Karate',
    },
    goals: {
      type: String,
      default: '',
    },
    status: {
      type: String,
      enum: ['pending', 'active', 'inactive', 'approved', 'rejected', 'new'],
      default: 'pending',
    },
    age: {
      type: Number,
      default: 18,
    },
    beltRank: {
      type: String,
      default: 'White Belt',
    },
    preferredBranch: {
      type: String,
      default: 'Central Honbu Dojo, Chennai',
    },
    program: {
      type: String,
      default: 'Shotokan Karate Beginners',
    },
    experienceYears: {
      type: Number,
      default: 0,
    },
    notes: {
      type: String,
      default: '',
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

export const Member = mongoose.models.Member || mongoose.model<IMember>('Member', MemberSchema);
