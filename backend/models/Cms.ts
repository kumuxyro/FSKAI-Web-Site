import mongoose, { Schema } from 'mongoose';

// 1. Program
const ProgramSchema = new Schema(
  {
    title: { type: String, required: true },
    subtitle: { type: String, default: '' },
    description: { type: String, default: '' },
    ageGroup: { type: String, default: 'All Ages' },
    schedule: { type: String, default: '' },
    intensity: { type: String, default: 'Intermediate' },
    features: [{ type: String }],
    imageUrl: { type: String, default: '' },
    category: { type: String, default: 'Shotokan' },
    status: { type: String, default: 'published' },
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

// 2. Achievement
const AchievementSchema = new Schema(
  {
    title: { type: String, required: true },
    year: { type: String, default: '2025' },
    category: { type: String, default: 'International Championship' },
    description: { type: String, default: '' },
    recipient: { type: String, default: 'FSKAI National Team' },
    imageUrl: { type: String, default: '' },
    medalCount: { type: String, default: '' },
    status: { type: String, default: 'published' },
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

// 3. Story
const StorySchema = new Schema(
  {
    name: { type: String, required: true },
    beltRank: { type: String, default: 'Black Belt 1st Dan' },
    quote: { type: String, default: '' },
    story: { type: String, default: '' },
    imageUrl: { type: String, default: '' },
    videoUrl: { type: String, default: '' },
    achievements: [{ type: String }],
    status: { type: String, default: 'published' },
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

// 4. Instructor
const InstructorSchema = new Schema(
  {
    name: { type: String, required: true },
    title: { type: String, default: 'Senior Instructor' },
    danRank: { type: String, default: '5th Dan Black Belt' },
    bio: { type: String, default: '' },
    specialties: [{ type: String }],
    imageUrl: { type: String, default: '' },
    status: { type: String, default: 'published' },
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

// 5. Location
const LocationSchema = new Schema(
  {
    name: { type: String, required: true },
    address: { type: String, required: true },
    city: { type: String, default: 'Chennai' },
    phone: { type: String, default: '' },
    email: { type: String, default: '' },
    schedule: { type: String, default: '' },
    mapEmbedUrl: { type: String, default: '' },
    status: { type: String, default: 'published' },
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

// 6. FAQ
const FaqSchema = new Schema(
  {
    question: { type: String, required: true },
    answer: { type: String, required: true },
    category: { type: String, default: 'General' },
    status: { type: String, default: 'published' },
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

// 7. SiteSettings Single Document
const SiteSettingsSchema = new Schema(
  {
    key: { type: String, default: 'global_site_settings', unique: true },
    academyName: { type: String, default: 'Funakoshi Shotokan Karate Association India' },
    associationName: { type: String, default: 'Funakoshi Shotokan Karate Association International (FSKAI)' },
    chiefInstructor: { type: String, default: 'Sensei Sunil Gavaskar – 5th Dan Black Belt' },
    contactPhone: { type: String, default: '+91 98400 12345' },
    contactEmail: { type: String, default: 'info@fskai.org' },
    mainAddress: { type: String, default: 'FSKAI Central Honbu Dojo, Anna Nagar West, Chennai, TN 600040' },
    facebookUrl: { type: String, default: 'https://facebook.com/fskai' },
    instagramUrl: { type: String, default: 'https://instagram.com/fskai_karate' },
    youtubeUrl: { type: String, default: 'https://youtube.com/fskai_official' },
    copyrightText: { type: String, default: '© 2026 Funakoshi Shotokan Karate Association International. All Rights Reserved.' },
    logoUrl: { type: String, default: '' },
    faviconUrl: { type: String, default: '' },
    heroBanners: { type: Schema.Types.Mixed, default: [] },
    homepageSections: { type: Schema.Types.Mixed, default: [] },
    navMenu: { type: Schema.Types.Mixed, default: [] },
    seo: { type: Schema.Types.Mixed, default: {} },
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

export const Program = mongoose.models.Program || mongoose.model('Program', ProgramSchema);
export const Achievement = mongoose.models.Achievement || mongoose.model('Achievement', AchievementSchema);
export const Story = mongoose.models.Story || mongoose.model('Story', StorySchema);
export const Instructor = mongoose.models.Instructor || mongoose.model('Instructor', InstructorSchema);
export const Location = mongoose.models.Location || mongoose.model('Location', LocationSchema);
export const Faq = mongoose.models.Faq || mongoose.model('Faq', FaqSchema);
export const SiteSettings = mongoose.models.SiteSettings || mongoose.model('SiteSettings', SiteSettingsSchema);
