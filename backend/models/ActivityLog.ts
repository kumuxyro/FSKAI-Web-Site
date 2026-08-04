import mongoose, { Schema, Document } from 'mongoose';

export interface IActivityLog extends Document {
  adminName: string;
  adminEmail: string;
  adminRole: string;
  adminAvatar?: string;
  actionType: string; // 'CREATE' | 'UPDATE' | 'DELETE' | 'LOGIN' | 'LOGOUT' | 'APPROVE' | 'REJECT' | 'EXPORT'
  module: string;     // 'Members' | 'Events' | 'Gallery' | 'Announcements' | 'Settings' | 'Profile' | 'Hero Banners' | 'CMS'
  description: string;
  affectedRecordId?: string;
  ipAddress?: string;
  browser?: string;
  os?: string;
  oldValue?: any;
  newValue?: any;
  createdAt: Date;
}

const ActivityLogSchema = new Schema<IActivityLog>(
  {
    adminName: { type: String, required: true, default: 'System Admin' },
    adminEmail: { type: String, required: true, default: 'admin@fskai.org' },
    adminRole: { type: String, required: true, default: 'Super Admin' },
    adminAvatar: { type: String, default: '' },
    actionType: { type: String, required: true, default: 'UPDATE' },
    module: { type: String, required: true, default: 'General' },
    description: { type: String, required: true },
    affectedRecordId: { type: String, default: '' },
    ipAddress: { type: String, default: '127.0.0.1' },
    browser: { type: String, default: 'Chrome' },
    os: { type: String, default: 'Linux' },
    oldValue: { type: Schema.Types.Mixed, default: null },
    newValue: { type: Schema.Types.Mixed, default: null },
  },
  {
    timestamps: true,
    strict: false,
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

ActivityLogSchema.index({ createdAt: -1 });
ActivityLogSchema.index({ adminEmail: 1 });
ActivityLogSchema.index({ module: 1 });
ActivityLogSchema.index({ actionType: 1 });

export const ActivityLog = mongoose.models.ActivityLog || mongoose.model<IActivityLog>('ActivityLog', ActivityLogSchema);
