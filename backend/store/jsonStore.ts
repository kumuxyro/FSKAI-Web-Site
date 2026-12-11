import fs from 'fs/promises';
import existsSync from 'fs';
import path from 'path';
import mongoose from 'mongoose';
import { isMongoConnected } from '../config/mongodb.js';
import { Member } from '../models/Member.js';
import { AdmissionApplication } from '../models/AdmissionApplication.js';
import { Event } from '../models/Event.js';
import { Gallery } from '../models/Gallery.js';
import { Announcement } from '../models/Announcement.js';
import { Contact } from '../models/Contact.js';
import { ActivityLog } from '../models/ActivityLog.js';
import {
  Program,
  Achievement,
  Story,
  Instructor,
  Location,
  Faq,
  SiteSettings,
} from '../models/Cms.js';

export interface QueryOptions {
  search?: string;
  status?: string;
  excludeStatuses?: string[];
  category?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

const DATA_DIR = process.env.VERCEL
  ? path.resolve('/tmp', 'fskai-data')
  : path.join(process.cwd(), 'backend', 'data');

// Initial seed data
const SEED_MEMBERS = [
  {
    fullName: 'Aarav Sharma',
    email: 'aarav.sharma@example.com',
    phone: '+91 98765 43210',
    age: 16,
    beltRank: 'Green Belt',
    preferredBranch: 'Central Honbu Dojo, Chennai',
    program: 'Shotokan Karate Advanced',
    status: 'pending',
    experienceYears: 2,
    notes: 'Applying for national tournament preparation squad.',
  },
  {
    fullName: 'Priya Patel',
    email: 'priya.patel@example.com',
    phone: '+91 98123 76543',
    age: 22,
    beltRank: 'Brown Belt',
    preferredBranch: 'Central Honbu Dojo, Chennai',
    program: 'Kumite Competition Squad',
    status: 'approved',
    experienceYears: 4,
    notes: 'Former state medalist seeking black belt track.',
  },
  {
    fullName: 'Rohan Verma',
    email: 'rohan.v@example.com',
    phone: '+91 97654 12389',
    age: 10,
    beltRank: 'White Belt',
    preferredBranch: 'Anna Nagar Dojo',
    program: 'Junior Champions (Ages 6-12)',
    status: 'pending',
    experienceYears: 0,
    notes: 'Parent requested weekend morning sessions.',
  },
];

const SEED_EVENTS = [
  {
    title: '28th All-India FSKAI Shotokan Karate Cup 2026',
    category: 'tournament',
    date: '2026-09-15',
    time: '08:00 AM - 06:00 PM',
    location: 'Sardar Vallabhbhai Patel Indoor Stadium, Chennai',
    description: 'National championship featuring Kata, Kumite, and Team Synchronized Kata across all age divisions.',
    imageUrl: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=800&auto=format&fit=crop',
    status: 'upcoming',
  },
  {
    title: 'International Masters Kata & Bunkai Seminar',
    category: 'seminar',
    date: '2026-10-05',
    time: '09:00 AM - 04:00 PM',
    location: 'FSKAI Central Honbu Dojo, Chennai',
    description: 'Special technical clinic conducted by Hanshi Sunil Gavaskar focusing on advanced Kanku-Dai and Unsu applications.',
    imageUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop',
    status: 'upcoming',
  },
];

const SEED_GALLERY = [
  {
    title: 'Hanshi Demonstrating Advanced Kata',
    category: 'Demonstrations',
    imageUrl: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=800&auto=format&fit=crop',
    caption: 'Sensei Sunil Gavaskar demonstrating Kanku-Dai kata execution during annual grand seminar.',
    photographer: 'Rahul Mehta',
    status: 'published',
  },
  {
    title: 'National Championship Kumite Finals',
    category: 'Championships',
    imageUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop',
    caption: 'High-speed Gyaku-Zuki point score during the Black Belt Men Senior finals.',
    photographer: 'FSKAI Media Team',
    status: 'published',
  },
];

const SEED_ANNOUNCEMENTS = [
  {
    title: 'Registration Open: 28th All-India Shotokan Cup 2026',
    category: 'Urgent Notice',
    message: 'All dojo chief instructors must submit final athlete rosters by August 30th, 2026. Late entries will not be accommodated.',
    published: true,
    priority: 'high',
    status: 'published',
  },
  {
    title: 'Special Summer Training Camp Schedule Released',
    category: 'General',
    message: 'Morning conditioning and Kata refinement sessions start this Monday at Honbu Dojo.',
    published: true,
    priority: 'medium',
    status: 'published',
  },
];

const SEED_CONTACTS = [
  {
    fullName: 'Siddharth Malhotra',
    name: 'Siddharth Malhotra',
    email: 'siddharth.m@gmail.com',
    phone: '+91 98333 44555',
    subject: 'Inquiry regarding corporate self-defense workshop',
    message: 'We would like to organize a 2-day self-defense bootcamp for 150 employees at our Tech Park campus.',
    type: 'Trial Request',
    status: 'new',
  },
];

async function ensureDataDirectory() {
  if (!existsSync.existsSync(DATA_DIR)) {
    await fs.mkdir(DATA_DIR, { recursive: true });
  }

  const seeds: Record<string, any[]> = {
    'members.json': SEED_MEMBERS,
    'events.json': SEED_EVENTS,
    'gallery.json': SEED_GALLERY,
    'announcements.json': SEED_ANNOUNCEMENTS,
    'contacts.json': SEED_CONTACTS,
  };

  for (const [filename, data] of Object.entries(seeds)) {
    const filePath = path.join(DATA_DIR, filename);
    if (!existsSync.existsSync(filePath)) {
      await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
    }
  }
}

export class JsonDataStore {
  private static instance: JsonDataStore;

  private constructor() {
    ensureDataDirectory().catch((err) =>
      console.error('[JsonDataStore] Initialization failed:', err)
    );
  }

  public static getInstance(): JsonDataStore {
    if (!JsonDataStore.instance) {
      JsonDataStore.instance = new JsonDataStore();
    }
    return JsonDataStore.instance;
  }

  private getFilePath(collection: string): string {
    const safeBase = path.basename(collection).replace(/[^a-zA-Z0-9._-]/g, '');
    const cleanName = safeBase.endsWith('.json') ? safeBase : `${safeBase}.json`;
    const resolved = path.resolve(DATA_DIR, cleanName);
    if (!resolved.startsWith(path.resolve(DATA_DIR) + path.sep)) {
      throw new Error('Invalid collection path');
    }
    return resolved;
  }

  private getMongoModel(collectionName: string): mongoose.Model<any> | null {
    const clean = collectionName.replace('.json', '').toLowerCase();
    switch (clean) {
      case 'members':
      case 'member':
        return Member as mongoose.Model<any>;
      case 'admissions':
      case 'admission':
      case 'admissionapplications':
        return AdmissionApplication as mongoose.Model<any>;
      case 'events':
      case 'event':
        return Event as mongoose.Model<any>;
      case 'gallery':
      case 'media':
        return Gallery as mongoose.Model<any>;
      case 'announcements':
      case 'announcement':
        return Announcement as mongoose.Model<any>;
      case 'contacts':
      case 'contact':
        return Contact as mongoose.Model<any>;
      case 'programs':
      case 'program':
        return Program as mongoose.Model<any>;
      case 'achievements':
      case 'achievement':
        return Achievement as mongoose.Model<any>;
      case 'stories':
      case 'story':
        return Story as mongoose.Model<any>;
      case 'instructors':
      case 'instructor':
        return Instructor as mongoose.Model<any>;
      case 'locations':
      case 'location':
        return Location as mongoose.Model<any>;
      case 'faqs':
      case 'faq':
        return Faq as mongoose.Model<any>;
      case 'activity_logs.json':
      case 'activity_logs':
      case 'logs':
      case 'activitylog':
        return ActivityLog as mongoose.Model<any>;
      default:
        return null;
    }
  }

  private async readCollection<T>(collection: string): Promise<T[]> {
    await ensureDataDirectory();
    const filePath = this.getFilePath(collection);
    try {
      const content = await fs.readFile(filePath, 'utf-8');
      return JSON.parse(content) as T[];
    } catch {
      return [];
    }
  }

  private async writeCollection<T>(collection: string, data: T[]): Promise<void> {
    await ensureDataDirectory();
    const filePath = this.getFilePath(collection);
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
  }

  /**
   * Seed MongoDB if empty when connected
   */
  public async seedMongoIfEmpty() {
    if (!isMongoConnected()) return;
    try {
      if ((await Member.countDocuments()) === 0) {
        await Member.create(SEED_MEMBERS);
      }
      if ((await Event.countDocuments()) === 0) {
        await Event.create(SEED_EVENTS);
      }
      if ((await Gallery.countDocuments()) === 0) {
        await Gallery.create(SEED_GALLERY);
      }
      if ((await Announcement.countDocuments()) === 0) {
        await Announcement.create(SEED_ANNOUNCEMENTS);
      }
      if ((await Contact.countDocuments()) === 0) {
        await Contact.create(SEED_CONTACTS);
      }
    } catch (err) {
      console.warn('Mongo seed notice:', err);
    }
  }

  /**
   * Idempotently normalize any pre-existing database records for Sensei Sunil Gavaskar
   * that still reference 8th Dan -> 5th Dan Black Belt (without touching other instructors).
   */
  public async normalizeMasterBeltRankInDb() {
    if (!isMongoConnected()) return;
    try {
      await (SiteSettings as any).updateMany(
        { chiefInstructor: { $regex: /sunil\s+gavaskar.*8th\s*dan/i } },
        { $set: { chiefInstructor: 'Sensei Sunil Gavaskar – 5th Dan Black Belt' } }
      );
      await (Instructor as any).updateMany(
        { name: { $regex: /sunil\s+gavaskar/i }, danRank: { $regex: /8th\s*dan/i } },
        { $set: { danRank: '5th Dan Black Belt' } }
      );
      await (Achievement as any).updateMany(
        { athleteName: { $regex: /sunil\s+gavaskar/i }, rank: { $regex: /8th\s*dan/i } },
        { $set: { rank: '5th Dan Black Belt' } }
      );
    } catch (err) {
      console.warn('Master belt rank DB sync notice:', err);
    }
  }

  /**
   * Generic find with filtering, searching, sorting, and pagination
   */
  public async find<T extends { id: string; [key: string]: any }>(
    collection: string,
    options: QueryOptions = {}
  ): Promise<PaginatedResult<T>> {
    if (isMongoConnected()) {
      const Model = this.getMongoModel(collection);
      if (Model) {
        await this.seedMongoIfEmpty();

        const queryObj: any = {};

        if (typeof options.status === 'string' && options.status && options.status !== 'all') {
          queryObj.status = options.status;
        } else if (Array.isArray(options.excludeStatuses) && options.excludeStatuses.length > 0) {
          queryObj.status = { $nin: options.excludeStatuses };
        }

        if (typeof options.category === 'string' && options.category && options.category !== 'all') {
          queryObj.category = options.category;
        }

        if (typeof options.search === 'string' && options.search.trim()) {
          const q = escapeRegex(options.search.trim().slice(0, 120));
          queryObj.$or = [
            { fullName: { $regex: q, $options: 'i' } },
            { studentFullName: { $regex: q, $options: 'i' } },
            { applicationId: { $regex: q, $options: 'i' } },
            { contactNumber: { $regex: q, $options: 'i' } },
            { whatsappNumber: { $regex: q, $options: 'i' } },
            { name: { $regex: q, $options: 'i' } },
            { title: { $regex: q, $options: 'i' } },
            { email: { $regex: q, $options: 'i' } },
            { phone: { $regex: q, $options: 'i' } },
            { message: { $regex: q, $options: 'i' } },
            { description: { $regex: q, $options: 'i' } },
          ];
        }

        const page = Math.max(1, options.page || 1);
        const limit = Math.min(500, Math.max(1, options.limit || 10));
        const sortBy = typeof options.sortBy === 'string' && /^[a-zA-Z0-9_]+$/.test(options.sortBy)
          ? options.sortBy
          : 'createdAt';
        const sortOrder = options.sortOrder === 'asc' ? 1 : -1;

        const total = await Model.countDocuments(queryObj);
        const rawDocs = await Model.find(queryObj)
          .sort({ [sortBy]: sortOrder })
          .skip((page - 1) * limit)
          .limit(limit);

        const data = rawDocs.map((doc: any) => {
          const json = doc.toJSON();
          json.id = json.id || doc._id.toString();
          return json as T;
        });

        const totalPages = Math.ceil(total / limit) || 1;

        return {
          data,
          total,
          page,
          limit,
          totalPages,
        };
      }
    }

    // Fallback to local JSON files
    let items = await this.readCollection<T>(collection);

    if (typeof options.search === 'string' && options.search.trim()) {
      const q = options.search.toLowerCase().trim();
      items = items.filter((item) =>
        Object.values(item).some((val) =>
          typeof val === 'string' && val.toLowerCase().includes(q)
        )
      );
    }

    if (typeof options.status === 'string' && options.status && options.status !== 'all') {
      items = items.filter((item) => item.status === options.status);
    } else if (Array.isArray(options.excludeStatuses) && options.excludeStatuses.length > 0) {
      const excluded = new Set(options.excludeStatuses.map((s) => s.toLowerCase()));
      items = items.filter(
        (item) => !(typeof item.status === 'string' && excluded.has(item.status.toLowerCase()))
      );
    }

    if (typeof options.category === 'string' && options.category && options.category !== 'all') {
      items = items.filter((item) => item.category === options.category);
    }

    const sortBy = options.sortBy || 'createdAt';
    const sortOrder = options.sortOrder === 'asc' ? 1 : -1;
    items.sort((a, b) => {
      const valA = a[sortBy] ?? '';
      const valB = b[sortBy] ?? '';
      if (valA < valB) return -1 * sortOrder;
      if (valA > valB) return 1 * sortOrder;
      return 0;
    });

    const total = items.length;
    const page = Math.max(1, options.page || 1);
    const limit = Math.max(1, options.limit || 10);
    const totalPages = Math.ceil(total / limit) || 1;

    const startIndex = (page - 1) * limit;
    const paginatedItems = items.slice(startIndex, startIndex + limit);

    return {
      data: paginatedItems,
      total,
      page,
      limit,
      totalPages,
    };
  }

  public async findById<T extends { id: string }>(
    collection: string,
    id: string
  ): Promise<T | null> {
    if (isMongoConnected()) {
      const Model = this.getMongoModel(collection);
      if (Model) {
        try {
          let doc: any = null;
          if (mongoose.Types.ObjectId.isValid(id)) {
            doc = await Model.findById(id);
          }
          if (!doc) {
            doc = await Model.findOne({ id: id });
          }
          if (doc) {
            const json = doc.toJSON();
            json.id = json.id || doc._id.toString();
            return json as T;
          }
        } catch {
          // ignore casting error
        }
      }
    }

    const items = await this.readCollection<T>(collection);
    return items.find((item) => item.id === id) || null;
  }

  public async create<T extends { id: string } = any>(
    collection: string,
    itemData: any
  ): Promise<T> {
    if (isMongoConnected()) {
      const Model = this.getMongoModel(collection);
      if (Model) {
        const createdDoc = await Model.create(itemData);
        const json = createdDoc.toJSON();
        json.id = json.id || createdDoc._id.toString();
        return json as T;
      }
    }

    const items = await this.readCollection<T>(collection);
    const prefix = collection.substring(0, 3);
    const id = itemData.id || `${prefix}-${Date.now()}`;
    const newItem = {
      ...itemData,
      id,
      createdAt: itemData.createdAt || new Date().toISOString(),
    } as unknown as T;

    items.unshift(newItem);
    await this.writeCollection(collection, items);
    return newItem;
  }

  public async update<T extends { id: string } = any>(
    collection: string,
    id: string,
    updateData: any
  ): Promise<T | null> {
    if (isMongoConnected()) {
      const Model = this.getMongoModel(collection);
      if (Model) {
        try {
          let updatedDoc: any = null;
          if (mongoose.Types.ObjectId.isValid(id)) {
            updatedDoc = await Model.findByIdAndUpdate(id, updateData, { new: true });
          }
          if (!updatedDoc) {
            updatedDoc = await Model.findOneAndUpdate({ id: id }, updateData, { new: true });
          }
          if (updatedDoc) {
            const json = updatedDoc.toJSON();
            json.id = json.id || updatedDoc._id.toString();
            return json as T;
          }
        } catch {
          // ignore error
        }
      }
    }

    const items = await this.readCollection<T>(collection);
    const index = items.findIndex((item) => item.id === id);
    if (index === -1) return null;

    const updatedItem = {
      ...items[index],
      ...updateData,
      updatedAt: new Date().toISOString(),
    };

    items[index] = updatedItem;
    await this.writeCollection(collection, items);
    return updatedItem;
  }

  public async delete<T extends { id: string }>(
    collection: string,
    id: string
  ): Promise<boolean> {
    if (isMongoConnected()) {
      const Model = this.getMongoModel(collection);
      if (Model) {
        try {
          let res: any = null;
          if (mongoose.Types.ObjectId.isValid(id)) {
            res = await Model.findByIdAndDelete(id);
          }
          if (!res) {
            res = await Model.findOneAndDelete({ id: id });
          }
          if (res) return true;
        } catch {
          // ignore error
        }
      }
    }

    const items = await this.readCollection<T>(collection);
    const filtered = items.filter((item) => item.id !== id);
    if (filtered.length === items.length) return false;

    await this.writeCollection(collection, filtered);
    return true;
  }

  public async getSingleData<T>(key: string, defaultValue: T): Promise<T> {
    if (isMongoConnected()) {
      try {
        let siteDoc: any = await (SiteSettings as any).findOne({ key: 'global_site_settings' });
        if (siteDoc) {
          const docObj = siteDoc.toObject();
          if (key === 'academy' || key === 'site_settings') {
            const { _id, __v, key: k, createdAt, updatedAt, ...rest } = docObj;
            return {
              academyName: 'Funakoshi Shotokan Karate Association India',
              associationName: 'Funakoshi Shotokan Karate Association International (FSKAI)',
              chiefInstructor: 'Sensei Sunil Gavaskar – 5th Dan Black Belt',
              contactPhone: '+91 98400 12345',
              contactEmail: 'info@fskai.org',
              mainAddress: 'FSKAI Central Honbu Dojo, Anna Nagar West, Chennai, TN 600040',
              facebookUrl: 'https://facebook.com/fskai',
              instagramUrl: 'https://instagram.com/fskai_karate',
              youtubeUrl: 'https://youtube.com/fskai_official',
              copyrightText: '© 2026 Funakoshi Shotokan Karate Association International. All Rights Reserved.',
              logoUrl: '',
              faviconUrl: '',
              ...rest,
            } as unknown as T;
          }
          if (key === 'hero_banners') {
            return (docObj.heroBanners || defaultValue) as T;
          }
          if (key === 'homepage_sections') {
            return (docObj.homepageSections || defaultValue) as T;
          }
          if (key === 'nav_menu') {
            return (docObj.navMenu || defaultValue) as T;
          }
          if (key === 'seo') {
            return (docObj.seo || defaultValue) as T;
          }
        }
      } catch (e) {
        console.warn('Mongo getSingleData error:', e);
      }
    }

    await ensureDataDirectory();
    const filePath = this.getFilePath(key);
    try {
      const content = await fs.readFile(filePath, 'utf-8');
      return JSON.parse(content) as T;
    } catch {
      return defaultValue;
    }
  }

  public async saveSingleData<T>(key: string, data: T): Promise<T> {
    if (isMongoConnected()) {
      try {
        let updatePayload: any = {};
        if (key === 'academy' || key === 'site_settings') {
          updatePayload = { ...(data as any) };
        } else if (key === 'hero_banners') {
          updatePayload = { heroBanners: data };
        } else if (key === 'homepage_sections') {
          updatePayload = { homepageSections: data };
        } else if (key === 'nav_menu') {
          updatePayload = { navMenu: data };
        } else if (key === 'seo') {
          updatePayload = { seo: data };
        }

        await (SiteSettings as any).findOneAndUpdate(
          { key: 'global_site_settings' },
          { $set: updatePayload },
          { upsert: true, new: true }
        );
      } catch (e) {
        console.warn('Mongo saveSingleData error:', e);
      }
    }

    await ensureDataDirectory();
    const filePath = this.getFilePath(key);
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
    return data;
  }

  public async count(collection: string, statusFilter?: string): Promise<number> {
    if (isMongoConnected()) {
      const Model = this.getMongoModel(collection);
      if (Model) {
        const query: any = {};
        if (statusFilter && statusFilter !== 'all') {
          query.status = statusFilter;
        }
        return await Model.countDocuments(query);
      }
    }

    const items = await this.readCollection<any>(collection);
    if (!statusFilter || statusFilter === 'all') return items.length;
    return items.filter((item) => item.status === statusFilter).length;
  }
}

export const dataStore = JsonDataStore.getInstance();
