import mongoose, { Schema, Document } from 'mongoose';
import bcrypt from 'bcryptjs';

export interface IAdmin extends Document {
  id?: string;
  email: string;
  password?: string;
  role: string;
  name?: string;
  avatar?: string;
  dojoBranch?: string;
  phone?: string;
  designation?: string;
  bio?: string;
  status?: string;
  provisionedFromEnv?: boolean;
  recoveryTokenApplied?: string;
  lastLogin?: Date;
  createdAt: Date;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

const AdminSchema: Schema = new Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      default: 'SUPER_ADMIN',
    },
    name: {
      type: String,
      default: 'FSKAI Super Admin',
    },
    avatar: {
      type: String,
      default: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
    },
    dojoBranch: {
      type: String,
      default: 'Central Honbu Dojo, Chennai',
    },
    phone: {
      type: String,
      default: '+91 98400 12345',
    },
    designation: {
      type: String,
      default: 'Chief Administrator',
    },
    bio: {
      type: String,
      default: 'Authorized Chief Administrator of Funakoshi Shotokan Karate Association International.',
    },
    status: {
      type: String,
      default: 'active',
    },
    provisionedFromEnv: {
      type: Boolean,
      default: false,
    },
    recoveryTokenApplied: {
      type: String,
      default: '',
    },
    lastLogin: {
      type: Date,
      default: Date.now,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
    strict: false,
    toJSON: {
      transform: (_doc, ret: Record<string, any>) => {
        ret.id = ret._id ? ret._id.toString() : '';
        delete ret._id;
        delete ret.__v;
        delete ret.password;
        delete ret.provisionedFromEnv;
        delete ret.recoveryTokenApplied;
        return ret;
      },
    },
  }
);

AdminSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  const pwd = this.password as string;
  // Avoid double-hashing if already a bcrypt hash
  if (/^\$2[aby]\$\d{2}\$/.test(pwd)) return;
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(pwd, salt);
});

AdminSchema.methods.comparePassword = async function (candidatePassword: string): Promise<boolean> {
  if (!candidatePassword || !this.password) return false;
  return bcrypt.compare(candidatePassword, this.password);
};

export const Admin: mongoose.Model<IAdmin> =
  (mongoose.models.Admin as mongoose.Model<IAdmin>) || mongoose.model<IAdmin>('Admin', AdminSchema);
