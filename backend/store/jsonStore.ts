import fs from 'fs/promises';
import existsSync from 'fs';
import path from 'path';

export interface QueryOptions {
  search?: string;
  status?: string;
  category?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

const DATA_DIR = path.join(process.cwd(), 'backend', 'data');

// Initial seed data if files don't exist
const SEED_MEMBERS = [
  {
    id: 'mem-101',
    fullName: 'Aarav Sharma',
    email: 'aarav.sharma@example.com',
    phone: '+91 98765 43210',
    age: 16,
    beltRank: 'Green Belt',
    preferredBranch: 'Central Honbu Dojo, Mumbai',
    program: 'Shotokan Karate Advanced',
    status: 'pending',
    experienceYears: 2,
    notes: 'Applying for national tournament preparation squad.',
    createdAt: '2026-08-01T10:15:00.000Z',
  },
  {
    id: 'mem-102',
    fullName: 'Priya Patel',
    email: 'priya.patel@example.com',
    phone: '+91 98123 76543',
    age: 22,
    beltRank: 'Brown Belt',
    preferredBranch: 'Bandra West Dojo, Mumbai',
    program: 'Kumite Competition Squad',
    status: 'approved',
    experienceYears: 4,
    notes: 'Former state medalist seeking black belt track.',
    createdAt: '2026-07-28T14:30:00.000Z',
  },
  {
    id: 'mem-103',
    fullName: 'Rohan Verma',
    email: 'rohan.v@example.com',
    phone: '+91 97654 12389',
    age: 10,
    beltRank: 'White Belt',
    preferredBranch: 'Andheri East Branch',
    program: 'Junior Champions (Ages 6-12)',
    status: 'pending',
    experienceYears: 0,
    notes: 'Parent requested weekend morning sessions.',
    createdAt: '2026-08-03T09:00:00.000Z',
  },
  {
    id: 'mem-104',
    fullName: 'Vikramaditya Singh',
    email: 'vikram.singh@example.com',
    phone: '+91 99887 66554',
    age: 28,
    beltRank: 'Black Belt 1st Dan',
    preferredBranch: 'Central Honbu Dojo, Mumbai',
    program: 'Kata Mastery & Bunkai',
    status: 'active',
    experienceYears: 8,
    notes: 'Instructor assistant trainee.',
    createdAt: '2026-06-15T11:20:00.000Z',
  },
  {
    id: 'mem-105',
    fullName: 'Ananya Deshmukh',
    email: 'ananya.d@example.com',
    phone: '+91 91234 56789',
    age: 19,
    beltRank: 'Yellow Belt',
    preferredBranch: 'Thane Regional Dojo',
    program: 'Women Self-Defense & Fitness',
    status: 'approved',
    experienceYears: 1,
    notes: 'Transferred from Pune branch.',
    createdAt: '2026-07-30T16:45:00.000Z',
  },
];

const SEED_EVENTS = [
  {
    id: 'evt-201',
    title: '28th All-India FSKAI Shotokan Karate Cup 2026',
    category: 'tournament',
    date: '2026-09-15',
    time: '08:00 AM - 06:00 PM',
    location: 'Sardar Vallabhbhai Patel Indoor Stadium, Mumbai',
    description: 'National championship featuring Kata, Kumite, and Team Synchronized Kata across all age divisions.',
    imageUrl: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=800&auto=format&fit=crop',
    registeredCount: 342,
    maxCapacity: 500,
    status: 'upcoming',
    createdAt: '2026-07-10T10:00:00.000Z',
  },
  {
    id: 'evt-202',
    title: 'International Masters Kata & Bunkai Seminar',
    category: 'seminar',
    date: '2026-10-05',
    time: '09:00 AM - 04:00 PM',
    location: 'FSKAI Central Hombu Dojo, Mumbai',
    description: 'Special technical clinic conducted by Hanshi Sunil Gavaskar focusing on advanced Kanku-Dai and Unsu applications.',
    imageUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop',
    registeredCount: 88,
    maxCapacity: 100,
    status: 'upcoming',
    createdAt: '2026-07-20T12:00:00.000Z',
  },
  {
    id: 'evt-203',
    title: 'Monsoon Kyu Belt Grading Examination',
    category: 'grading',
    date: '2026-08-25',
    time: '10:00 AM - 02:00 PM',
    location: 'All Affiliated FSKAI Dojos',
    description: 'Official belt promotion test for White to Brown Belt students.',
    imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop',
    registeredCount: 195,
    maxCapacity: 250,
    status: 'upcoming',
    createdAt: '2026-07-25T08:30:00.000Z',
  },
];

const SEED_GALLERY = [
  {
    id: 'gal-301',
    title: 'Hanshi Demonstrating Advanced Kata',
    category: 'Demonstrations',
    imageUrl: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=800&auto=format&fit=crop',
    caption: 'Sensei Sunil Gavaskar demonstrating Kanku-Dai kata execution during annual grand seminar.',
    photographer: 'Rahul Mehta',
    featured: true,
    uploadedAt: '2026-07-01',
  },
  {
    id: 'gal-302',
    title: 'National Championship Kumite Finals',
    category: 'Championships',
    imageUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop',
    caption: 'High-speed Gyaku-Zuki point score during the Black Belt Men Senior finals.',
    photographer: 'Vikram R.',
    featured: true,
    uploadedAt: '2026-06-20',
  },
  {
    id: 'gal-303',
    title: 'Junior Black Belt Graduation Ceremony',
    category: 'Grading & Belts',
    imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop',
    caption: 'Proud new Shodan black belt recipients holding official Japan certificates.',
    photographer: 'FSKAI Media Team',
    featured: false,
    uploadedAt: '2026-05-18',
  },
];

const SEED_ANNOUNCEMENTS = [
  {
    id: 'ann-401',
    title: 'Registration Open: 28th All-India Shotokan Cup 2026',
    category: 'Urgent Notice',
    content: 'All dojo chief instructors must submit final athlete rosters by August 30th, 2026. Late entries will not be accommodated.',
    priority: 'high',
    status: 'published',
    publishDate: '2026-08-01',
    author: 'Hanshi Sunil Gavaskar',
  },
  {
    id: 'ann-402',
    title: 'Special Summer Training Camp Schedule Released',
    category: 'General',
    content: 'Morning conditioning and Kata refinement sessions start this Monday at Hombu Dojo.',
    priority: 'medium',
    status: 'published',
    publishDate: '2026-07-25',
    author: 'Sensei Rajesh Kumar',
  },
  {
    id: 'ann-403',
    title: 'Updated Dan Diploma Verification Portal',
    category: 'Grading Exam',
    content: 'All black belts can now verify international accreditation numbers directly via the new portal.',
    priority: 'low',
    status: 'draft',
    publishDate: '2026-08-02',
    author: 'Admin Office',
  },
];

const SEED_CONTACTS = [
  {
    id: 'con-501',
    fullName: 'Siddharth Malhotra',
    email: 'siddharth.m@gmail.com',
    phone: '+91 98333 44555',
    subject: 'Inquiry regarding corporate self-defense workshop',
    message: 'We would like to organize a 2-day self-defense bootcamp for 150 employees at our Tech Park campus.',
    type: 'Trial Request',
    status: 'new',
    createdAt: '2026-08-03T11:20:00.000Z',
  },
  {
    id: 'con-502',
    fullName: 'Meera Iyer',
    email: 'meera.iyer@yahoo.com',
    phone: '+91 97222 11000',
    subject: 'Dojo affiliation request for Pune center',
    message: 'I am a 3rd Dan Shotokan instructor running a local academy in Kothrud, Pune. Seeking official FSKAI affiliation.',
    type: 'Branch Inquiry',
    status: 'in_progress',
    createdAt: '2026-07-31T09:45:00.000Z',
  },
  {
    id: 'con-503',
    fullName: 'Kabir Das',
    email: 'kabir.das@outlook.com',
    phone: '+91 96111 88222',
    subject: 'Tournament Sponsorship Proposal',
    message: 'On behalf of Zenith Sports Gear, we wish to present a sponsorship package for the upcoming All-India Cup.',
    type: 'Sponsorship',
    status: 'replied',
    createdAt: '2026-07-26T15:10:00.000Z',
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
    const cleanName = collection.endsWith('.json') ? collection : `${collection}.json`;
    return path.join(DATA_DIR, cleanName);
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
   * Generic find with filtering, searching, sorting, and pagination
   */
  public async find<T extends { id: string; [key: string]: any }>(
    collection: string,
    options: QueryOptions = {}
  ): Promise<PaginatedResult<T>> {
    let items = await this.readCollection<T>(collection);

    // Search query filter (searches across text string fields)
    if (options.search && options.search.trim()) {
      const q = options.search.toLowerCase().trim();
      items = items.filter((item) =>
        Object.values(item).some((val) =>
          typeof val === 'string' && val.toLowerCase().includes(q)
        )
      );
    }

    // Status filter
    if (options.status && options.status !== 'all') {
      items = items.filter((item) => item.status === options.status);
    }

    // Category filter
    if (options.category && options.category !== 'all') {
      items = items.filter((item) => item.category === options.category);
    }

    // Sort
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
    const items = await this.readCollection<T>(collection);
    return items.find((item) => item.id === id) || null;
  }

  public async create<T extends { id: string }>(
    collection: string,
    itemData: Omit<T, 'id'> & Partial<Pick<T, 'id'>>
  ): Promise<T> {
    const items = await this.readCollection<T>(collection);
    const prefix = collection.substring(0, 3);
    const id = itemData.id || `${prefix}-${Date.now()}`;
    const newItem = {
      ...itemData,
      id,
      createdAt: (itemData as any).createdAt || new Date().toISOString(),
    } as T;

    items.unshift(newItem);
    await this.writeCollection(collection, items);
    return newItem;
  }

  public async update<T extends { id: string }>(
    collection: string,
    id: string,
    updateData: Partial<T>
  ): Promise<T | null> {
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
    const items = await this.readCollection<T>(collection);
    const filtered = items.filter((item) => item.id !== id);
    if (filtered.length === items.length) return false;

    await this.writeCollection(collection, filtered);
    return true;
  }

  public async count(collection: string, statusFilter?: string): Promise<number> {
    const items = await this.readCollection<any>(collection);
    if (!statusFilter || statusFilter === 'all') return items.length;
    return items.filter((item) => item.status === statusFilter).length;
  }
}

export const dataStore = JsonDataStore.getInstance();
