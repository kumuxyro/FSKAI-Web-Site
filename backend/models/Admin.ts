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
      default: 'Super Admin',
    },
    name: {
      type: String,
      default: 'Hanshi Sunil Gavaskar',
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
      default: 'Chief Administrator & Grand Master',
    },
    bio: {
      type: String,
      default: 'Hanshi Sunil Gavaskar is the founder and Grandmaster of Funakoshi Shotokan Karate Association India.',
    },
    status: {
      type: String,
      default: 'active',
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
      transform: (doc, ret: Record<string, any>) => {
        ret.id = ret._id ? ret._id.toString() : '';
        delete ret._id;
        delete ret.__v;
        delete ret.password;
        return ret;
      },
    },
  }
);

AdminSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password as string, salt);
  } catch (err: any) {
    throw err;
  }
});

AdminSchema.methods.comparePassword = async function (candidatePassword: string): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password);
};

export const Admin = mongoose.models.Admin || mongoose.model<IAdmin>('Admin', AdminSchema);
