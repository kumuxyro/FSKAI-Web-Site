import mongoose, { Schema, Document } from 'mongoose';

export type AdmissionStatus =
  | 'NEW'
  | 'UNDER REVIEW'
  | 'ON HOLD'
  | 'APPROVED'
  | 'REJECTED'
  | 'CONTACTED';

export type KarateExperienceLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface AdmissionStatusHistoryEntry {
  status: AdmissionStatus;
  changedAt: Date | string;
  changedBy: string;
  changedByEmail?: string;
  note?: string;
}

export interface IAdmissionApplication extends Document {
  id?: string;
  applicationId: string;
  studentFullName: string;
  dateOfBirth: string;
  gender: string;
  parentGuardianName?: string;
  contactNumber: string;
  whatsappNumber?: string;
  email: string;
  residentialAddress: string;
  city?: string;
  karateExperience: string;
  interestedProgram: string;
  preferredLocation?: string;
  preferredSlot?: string;
  additionalInfo?: string;
  status: AdmissionStatus;
  statusHistory: AdmissionStatusHistoryEntry[];
  adminNotes?: string;
  notificationStatus?: {
    emailSent: boolean;
    whatsappSent: boolean;
    note?: string;
  };
  submittedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

export const ADMISSION_STATUSES: AdmissionStatus[] = [
  'NEW',
  'UNDER REVIEW',
  'ON HOLD',
  'APPROVED',
  'REJECTED',
  'CONTACTED',
];

export const KARATE_EXPERIENCE_LEVELS: KarateExperienceLevel[] = [
  'Beginner',
  'Intermediate',
  'Advanced',
];

const StatusHistoryEntrySchema = new Schema(
  {
    status: {
      type: String,
      enum: ADMISSION_STATUSES,
      required: true,
    },
    changedAt: {
      type: Date,
      default: Date.now,
    },
    changedBy: {
      type: String,
      trim: true,
      default: 'System',
      maxlength: 140,
    },
    changedByEmail: {
      type: String,
      trim: true,
      default: '',
      maxlength: 160,
    },
    note: {
      type: String,
      trim: true,
      default: '',
      maxlength: 500,
    },
  },
  { _id: false }
);

const AdmissionApplicationSchema: Schema = new Schema(
  {
    applicationId: {
      type: String,
      required: true,
      unique: true,
      index: true,
      trim: true,
    },
    studentFullName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 140,
    },
    dateOfBirth: {
      type: String,
      required: true,
      trim: true,
      maxlength: 30,
    },
    gender: {
      type: String,
      required: true,
      trim: true,
      maxlength: 40,
    },
    parentGuardianName: {
      type: String,
      trim: true,
      default: '',
      maxlength: 140,
    },
    contactNumber: {
      type: String,
      required: true,
      trim: true,
      maxlength: 30,
    },
    whatsappNumber: {
      type: String,
      trim: true,
      default: '',
      maxlength: 30,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 160,
    },
    residentialAddress: {
      type: String,
      required: true,
      trim: true,
      maxlength: 500,
    },
    city: {
      type: String,
      trim: true,
      default: '',
      maxlength: 100,
    },
    karateExperience: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    interestedProgram: {
      type: String,
      required: true,
      trim: true,
      maxlength: 160,
    },
    preferredLocation: {
      type: String,
      trim: true,
      default: '',
      maxlength: 200,
    },
    preferredSlot: {
      type: String,
      trim: true,
      default: '',
      maxlength: 120,
    },
    additionalInfo: {
      type: String,
      trim: true,
      default: '',
      maxlength: 1500,
    },
    status: {
      type: String,
      enum: ADMISSION_STATUSES,
      default: 'NEW',
      index: true,
    },
    statusHistory: {
      type: [StatusHistoryEntrySchema],
      default: [],
    },
    adminNotes: {
      type: String,
      trim: true,
      default: '',
      maxlength: 3000,
    },
    notificationStatus: {
      emailSent: { type: Boolean, default: false },
      whatsappSent: { type: Boolean, default: false },
      note: { type: String, default: '' },
    },
    submittedAt: {
      type: Date,
      default: Date.now,
      index: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform: (_doc, ret: Record<string, any>) => {
        ret.id = ret._id ? ret._id.toString() : ret.id || '';
        delete ret._id;
        delete ret.__v;
        return ret;
      },
    },
  }
);

export const AdmissionApplication: mongoose.Model<IAdmissionApplication> =
  (mongoose.models.AdmissionApplication as mongoose.Model<IAdmissionApplication>) ||
  mongoose.model<IAdmissionApplication>('AdmissionApplication', AdmissionApplicationSchema);
