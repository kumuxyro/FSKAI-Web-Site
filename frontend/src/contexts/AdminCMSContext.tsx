import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  AnnouncementItem,
  AdminEventItem,
  MediaLibraryItem,
  ProgramCMSItem,
  AchievementCMSItem,
  StoryCMSItem,
  InstructorCMSItem,
  LocationCMSItem,
  FAQCMSItem,
  HeroBannerCMSItem,
  HomepageSectionCMSItem,
  NavMenuCMSItem,
  SEOSettingsCMS,
  SiteSettingsCMS,
  AuditLogItem,
  ContentStatus,
} from '../types/admin';

import {
  INITIAL_ANNOUNCEMENTS,
  INITIAL_EVENTS,
  INITIAL_MEDIA,
  INITIAL_PROGRAMS,
  INITIAL_ACHIEVEMENTS,
  INITIAL_STORIES,
  INITIAL_INSTRUCTORS,
  INITIAL_LOCATIONS,
  INITIAL_FAQS,
  INITIAL_HERO_BANNERS,
  INITIAL_HOMEPAGE_SECTIONS,
  INITIAL_NAV_MENU,
  INITIAL_SEO_SETTINGS,
  INITIAL_SITE_SETTINGS,
  INITIAL_AUDIT_LOGS,
} from '../constants/adminInitialData';

import {
  getPublicEventsApi,
  createEventApi,
  updateEventApi,
  deleteEventApi,
  getPublicGalleryApi,
  createGalleryItemApi,
  deleteGalleryItemApi,
  getPublicAnnouncementsApi,
  createAnnouncementApi,
  updateAnnouncementApi,
  deleteAnnouncementApi,
  getSiteSettingsApi,
  updateSiteSettingsApi,
  getHeroBannersApi,
  updateHeroBannersApi,
  getHomepageSectionsApi,
  updateHomepageSectionsApi,
  getNavMenuApi,
  updateNavMenuApi,
  getSEOSettingsApi,
  updateSEOSettingsApi,
  getPublicProgramsApi,
  createProgramApi,
  updateProgramApi,
  deleteProgramApi,
  getPublicAchievementsApi,
  createAchievementApi,
  updateAchievementApi,
  deleteAchievementApi,
  getPublicStoriesApi,
  createStoryApi,
  updateStoryApi,
  deleteStoryApi,
  getPublicInstructorsApi,
  createInstructorApi,
  updateInstructorApi,
  deleteInstructorApi,
  getPublicLocationsApi,
  createLocationApi,
  updateLocationApi,
  deleteLocationApi,
  getPublicFaqsApi,
  createFaqApi,
  updateFaqApi,
  deleteFaqApi,
} from '../services/api';

const CMS_STORAGE_KEY_PREFIX = 'fskai_cms_v1_';

// Remove legacy audit log cache from public browser storage
try {
  if (typeof window !== 'undefined' && window.localStorage) {
    window.localStorage.removeItem(CMS_STORAGE_KEY_PREFIX + 'logs');
  }
} catch {
  // ignore
}

function normalizeSunilRankInCache<T>(key: string, data: T): T {
  const replaceEighthDan = (val: string) =>
    val.replace(/8th\s*Dan(?:\s*Black\s*Belt)?(?:\s*\(Kyoshi\))?/gi, '5th Dan Black Belt');

  if (key === 'instructors' && Array.isArray(data)) {
    return data.map((item: any) =>
      typeof item?.name === 'string' && /sunil\s+gavaskar/i.test(item.name) && typeof item.danRank === 'string' && /8th\s*dan/i.test(item.danRank)
        ? { ...item, danRank: replaceEighthDan(item.danRank) }
        : item
    ) as unknown as T;
  }

  if (key === 'achievements' && Array.isArray(data)) {
    return data.map((item: any) =>
      typeof item?.athleteName === 'string' && /sunil\s+gavaskar/i.test(item.athleteName) && typeof item.rank === 'string' && /8th\s*dan/i.test(item.rank)
        ? { ...item, rank: replaceEighthDan(item.rank) }
        : item
    ) as unknown as T;
  }

  if (key === 'siteSettings' && data && typeof data === 'object') {
    const obj = data as any;
    if (typeof obj.chiefInstructor === 'string' && /sunil\s+gavaskar/i.test(obj.chiefInstructor) && /8th\s*dan/i.test(obj.chiefInstructor)) {
      return { ...obj, chiefInstructor: 'Sensei Sunil Gavaskar – 5th Dan Black Belt' } as unknown as T;
    }
  }

  return data;
}

function getStorage<T>(key: string, defaultValue: T): T {
  try {
    const raw = localStorage.getItem(CMS_STORAGE_KEY_PREFIX + key);
    if (raw) {
      const parsed = JSON.parse(raw);
      return normalizeSunilRankInCache(key, parsed);
    }
  } catch (e) {
    console.error('Failed to parse CMS storage for key', key, e);
  }
  return defaultValue;
}

function setStorage<T>(key: string, value: T) {
  try {
    localStorage.setItem(CMS_STORAGE_KEY_PREFIX + key, JSON.stringify(value));
  } catch (e) {
    console.error('Failed to save CMS storage for key', key, e);
  }
}

interface AdminCMSContextType {
  // Collections
  announcements: AnnouncementItem[];
  events: AdminEventItem[];
  media: MediaLibraryItem[];
  programs: ProgramCMSItem[];
  achievements: AchievementCMSItem[];
  stories: StoryCMSItem[];
  instructors: InstructorCMSItem[];
  locations: LocationCMSItem[];
  faqs: FAQCMSItem[];
  heroBanners: HeroBannerCMSItem[];
  homepageSections: HomepageSectionCMSItem[];
  navMenu: NavMenuCMSItem[];
  seoSettings: SEOSettingsCMS;
  siteSettings: SiteSettingsCMS;
  auditLogs: AuditLogItem[];

  // Announcements CRUD
  addAnnouncement: (item: Omit<AnnouncementItem, 'id' | 'publishDate'>) => void;
  updateAnnouncement: (id: string, item: Partial<AnnouncementItem>) => void;
  deleteAnnouncement: (id: string) => void;
  bulkDeleteAnnouncements: (ids: string[]) => void;
  bulkPublishAnnouncements: (ids: string[], status: ContentStatus) => void;

  // Events CRUD
  addEvent: (item: Omit<AdminEventItem, 'id' | 'registeredCount'>) => void;
  updateEvent: (id: string, item: Partial<AdminEventItem>) => void;
  deleteEvent: (id: string) => void;
  bulkDeleteEvents: (ids: string[]) => void;
  bulkPublishEvents: (ids: string[], status: ContentStatus) => void;

  // Media CRUD
  addMedia: (item: Omit<MediaLibraryItem, 'id' | 'uploadedAt'>) => void;
  deleteMedia: (id: string) => void;
  bulkDeleteMedia: (ids: string[]) => void;

  // Programs CRUD
  addProgram: (item: Omit<ProgramCMSItem, 'id'>) => void;
  updateProgram: (id: string, item: Partial<ProgramCMSItem>) => void;
  deleteProgram: (id: string) => void;

  // Achievements CRUD
  addAchievement: (item: Omit<AchievementCMSItem, 'id'>) => void;
  updateAchievement: (id: string, item: Partial<AchievementCMSItem>) => void;
  deleteAchievement: (id: string) => void;

  // Stories CRUD
  addStory: (item: Omit<StoryCMSItem, 'id'>) => void;
  updateStory: (id: string, item: Partial<StoryCMSItem>) => void;
  deleteStory: (id: string) => void;

  // Instructors CRUD
  addInstructor: (item: Omit<InstructorCMSItem, 'id'>) => void;
  updateInstructor: (id: string, item: Partial<InstructorCMSItem>) => void;
  deleteInstructor: (id: string) => void;

  // Locations CRUD
  addLocation: (item: Omit<LocationCMSItem, 'id'>) => void;
  updateLocation: (id: string, item: Partial<LocationCMSItem>) => void;
  deleteLocation: (id: string) => void;

  // FAQs CRUD
  addFAQ: (item: Omit<FAQCMSItem, 'id'>) => void;
  updateFAQ: (id: string, item: Partial<FAQCMSItem>) => void;
  deleteFAQ: (id: string) => void;

  // Settings & Structural
  updateHeroBanners: (banners: HeroBannerCMSItem[]) => void;
  updateHomepageSections: (sections: HomepageSectionCMSItem[]) => void;
  updateNavMenu: (nav: NavMenuCMSItem[]) => void;
  updateSEOSettings: (settings: Partial<SEOSettingsCMS>) => void;
  updateSiteSettings: (settings: Partial<SiteSettingsCMS>) => void;

  // Reset
  resetToDefaultData: () => void;
}

const AdminCMSContext = createContext<AdminCMSContextType | undefined>(undefined);

export const AdminCMSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>(() =>
    getStorage('announcements', INITIAL_ANNOUNCEMENTS)
  );
  const [events, setEvents] = useState<AdminEventItem[]>(() => getStorage('events', INITIAL_EVENTS));
  const [media, setMedia] = useState<MediaLibraryItem[]>(() => getStorage('media', INITIAL_MEDIA));
  const [programs, setPrograms] = useState<ProgramCMSItem[]>(() => getStorage('programs', INITIAL_PROGRAMS));
  const [achievements, setAchievements] = useState<AchievementCMSItem[]>(() =>
    getStorage('achievements', INITIAL_ACHIEVEMENTS)
  );
  const [stories, setStories] = useState<StoryCMSItem[]>(() => getStorage('stories', INITIAL_STORIES));
  const [instructors, setInstructors] = useState<InstructorCMSItem[]>(() =>
    getStorage('instructors', INITIAL_INSTRUCTORS)
  );
  const [locations, setLocations] = useState<LocationCMSItem[]>(() => getStorage('locations', INITIAL_LOCATIONS));
  const [faqs, setFaqs] = useState<FAQCMSItem[]>(() => getStorage('faqs', INITIAL_FAQS));
  const [heroBanners, setHeroBanners] = useState<HeroBannerCMSItem[]>(() =>
    getStorage('hero_banners', INITIAL_HERO_BANNERS)
  );
  const [homepageSections, setHomepageSections] = useState<HomepageSectionCMSItem[]>(() =>
    getStorage('homepage_sections', INITIAL_HOMEPAGE_SECTIONS)
  );
  const [navMenu, setNavMenu] = useState<NavMenuCMSItem[]>(() => getStorage('nav_menu', INITIAL_NAV_MENU));
  const [seoSettings, setSeoSettings] = useState<SEOSettingsCMS>(() => getStorage('seo', INITIAL_SEO_SETTINGS));
  const [siteSettings, setSiteSettings] = useState<SiteSettingsCMS>(() => getStorage('settings', INITIAL_SITE_SETTINGS));
  const [auditLogs, setAuditLogs] = useState<AuditLogItem[]>([]);

  // Initial backend fetch sync using strictly public read endpoints
  useEffect(() => {
    async function loadBackendData() {
      try {
        const settingsRes = await getSiteSettingsApi();
        if (settingsRes?.data) {
          setSiteSettings((prev) => ({ ...prev, ...settingsRes.data }));
        }
      } catch {
        // fallback to defaults
      }

      try {
        const heroRes = await getHeroBannersApi();
        if (Array.isArray(heroRes?.data) && heroRes.data.length > 0) {
          setHeroBanners(heroRes.data);
        }
      } catch {
        // fallback
      }

      try {
        const hpRes = await getHomepageSectionsApi();
        if (Array.isArray(hpRes?.data) && hpRes.data.length > 0) {
          setHomepageSections(hpRes.data);
        }
      } catch {
        // fallback
      }

      try {
        const navRes = await getNavMenuApi();
        if (Array.isArray(navRes?.data) && navRes.data.length > 0) {
          setNavMenu(navRes.data);
        }
      } catch {
        // fallback
      }

      try {
        const seoRes = await getSEOSettingsApi();
        if (seoRes?.data?.siteTitle) {
          setSeoSettings((prev) => ({ ...prev, ...seoRes.data }));
        }
      } catch {
        // fallback
      }

      try {
        const eventsRes = await getPublicEventsApi();
        if (Array.isArray(eventsRes?.data) && eventsRes.data.length > 0) {
          setEvents(eventsRes.data);
        }
      } catch {
        // fallback
      }

      try {
        const mediaRes = await getPublicGalleryApi();
        if (Array.isArray(mediaRes?.data) && mediaRes.data.length > 0) {
          const normalizedMedia: MediaLibraryItem[] = mediaRes.data.map((m: any) => ({
            id: m.id || m._id || `med-${Math.random().toString(36).slice(2)}`,
            title: m.title || 'FSKAI Gallery Image',
            type: m.type === 'video' ? 'video' : 'photo',
            url: m.url || m.imageUrl || '',
            thumbnailUrl: m.thumbnailUrl || m.imageUrl || m.url || '',
            category: m.category || 'Dojo Life',
            uploadedAt: m.uploadedAt || (m.createdAt ? String(m.createdAt).split('T')[0] : ''),
            size: m.size || 'HD',
            status: m.status || 'published',
          }));
          setMedia(normalizedMedia);
        }
      } catch {
        // fallback
      }

      try {
        const annRes = await getPublicAnnouncementsApi();
        if (Array.isArray(annRes?.data) && annRes.data.length > 0) {
          const normalizedAnn: AnnouncementItem[] = annRes.data.map((a: any) => ({
            id: a.id || a._id || `ann-${Math.random().toString(36).slice(2)}`,
            title: a.title || '',
            content: a.content || a.message || '',
            category: a.category || 'General',
            priority: a.priority || 'medium',
            status: a.status || (a.published === false ? 'draft' : 'published'),
            publishDate: a.publishDate || (a.createdAt ? String(a.createdAt).split('T')[0] : ''),
            author: a.author || 'FSKAI Administration',
          }));
          setAnnouncements(normalizedAnn);
        }
      } catch {
        // fallback
      }

      try {
        const progRes = await getPublicProgramsApi();
        if (Array.isArray(progRes?.data) && progRes.data.length > 0) {
          setPrograms(progRes.data);
        }
      } catch {
        // fallback
      }

      try {
        const achRes = await getPublicAchievementsApi();
        if (Array.isArray(achRes?.data) && achRes.data.length > 0) {
          setAchievements(achRes.data);
        }
      } catch {
        // fallback
      }

      try {
        const stoRes = await getPublicStoriesApi();
        if (Array.isArray(stoRes?.data) && stoRes.data.length > 0) {
          setStories(stoRes.data);
        }
      } catch {
        // fallback
      }

      try {
        const insRes = await getPublicInstructorsApi();
        if (Array.isArray(insRes?.data) && insRes.data.length > 0) {
          setInstructors(insRes.data);
        }
      } catch {
        // fallback
      }

      try {
        const locRes = await getPublicLocationsApi();
        if (Array.isArray(locRes?.data) && locRes.data.length > 0) {
          setLocations(locRes.data);
        }
      } catch {
        // fallback
      }

      try {
        const faqRes = await getPublicFaqsApi();
        if (Array.isArray(faqRes?.data) && faqRes.data.length > 0) {
          setFaqs(faqRes.data);
        }
      } catch {
        // fallback
      }
    }

    loadBackendData();
  }, []);

  // Sync public content cache to local storage (never audit logs or auth data)
  useEffect(() => setStorage('announcements', announcements), [announcements]);
  useEffect(() => setStorage('events', events), [events]);
  useEffect(() => setStorage('media', media), [media]);
  useEffect(() => setStorage('programs', programs), [programs]);
  useEffect(() => setStorage('achievements', achievements), [achievements]);
  useEffect(() => setStorage('stories', stories), [stories]);
  useEffect(() => setStorage('instructors', instructors), [instructors]);
  useEffect(() => setStorage('locations', locations), [locations]);
  useEffect(() => setStorage('faqs', faqs), [faqs]);
  useEffect(() => setStorage('hero_banners', heroBanners), [heroBanners]);
  useEffect(() => setStorage('homepage_sections', homepageSections), [homepageSections]);
  useEffect(() => setStorage('nav_menu', navMenu), [navMenu]);
  useEffect(() => setStorage('seo', seoSettings), [seoSettings]);
  useEffect(() => setStorage('settings', siteSettings), [siteSettings]);

  const addAuditLog = (action: AuditLogItem['action'], module: string, targetTitle: string) => {
    const newLog: AuditLogItem = {
      id: `log-${Date.now()}`,
      userName: 'Administrator',
      userRole: 'Super Admin',
      action,
      module,
      targetTitle,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
    };
    setAuditLogs((prev) => [newLog, ...prev.slice(0, 49)]);
  };

  // Announcements
  const addAnnouncement = async (item: Omit<AnnouncementItem, 'id' | 'publishDate'>) => {
    const tempId = `ann-${Date.now()}`;
    const newItem: AnnouncementItem = {
      ...item,
      id: tempId,
      publishDate: new Date().toISOString().split('T')[0],
    };
    setAnnouncements((prev) => [newItem, ...prev]);
    addAuditLog('CREATE', 'Announcements', newItem.title);

    try {
      const res = await createAnnouncementApi({ ...item, message: item.content });
      if (res?.data?.id) {
        setAnnouncements((prev) => prev.map((a) => (a.id === tempId ? { ...a, id: res.data.id } : a)));
      }
    } catch (e) {
      console.warn('Failed to post announcement to REST API:', e);
    }
  };

  const updateAnnouncement = async (id: string, item: Partial<AnnouncementItem>) => {
    setAnnouncements((prev) =>
      prev.map((a) => (a.id === id ? { ...a, ...item } : a))
    );
    addAuditLog('UPDATE', 'Announcements', item.title || id);

    try {
      await updateAnnouncementApi(id, { ...item, ...(item.content ? { message: item.content } : {}) });
    } catch (e) {
      console.warn('Failed to update announcement in REST API:', e);
    }
  };

  const deleteAnnouncement = async (id: string) => {
    const target = announcements.find((a) => a.id === id);
    setAnnouncements((prev) => prev.filter((a) => a.id !== id));
    if (target) addAuditLog('DELETE', 'Announcements', target.title);

    try {
      await deleteAnnouncementApi(id);
    } catch (e) {
      console.warn('Failed to delete announcement from REST API:', e);
    }
  };

  const bulkDeleteAnnouncements = (ids: string[]) => {
    setAnnouncements((prev) => prev.filter((a) => !ids.includes(a.id)));
    ids.forEach((id) => deleteAnnouncementApi(id).catch(() => {}));
    addAuditLog('BULK_DELETE', 'Announcements', `${ids.length} Announcement Items`);
  };

  const bulkPublishAnnouncements = (ids: string[], status: ContentStatus) => {
    setAnnouncements((prev) =>
      prev.map((a) => (ids.includes(a.id) ? { ...a, status } : a))
    );
    ids.forEach((id) => updateAnnouncementApi(id, { status, published: status === 'published' }).catch(() => {}));
    addAuditLog(status === 'published' ? 'PUBLISH' : 'UNPUBLISH', 'Announcements', `${ids.length} Announcement Items`);
  };

  // Events
  const addEvent = async (item: Omit<AdminEventItem, 'id' | 'registeredCount'>) => {
    const tempId = `evt-${Date.now()}`;
    const newItem: AdminEventItem = {
      ...item,
      id: tempId,
      registeredCount: 0,
    };
    setEvents((prev) => [newItem, ...prev]);
    addAuditLog('CREATE', 'Events', newItem.title);

    try {
      const res = await createEventApi(item);
      if (res?.data?.id) {
        setEvents((prev) => prev.map((e) => (e.id === tempId ? { ...e, id: res.data.id } : e)));
      }
    } catch (e) {
      console.warn('Failed to post event to REST API:', e);
    }
  };

  const updateEvent = async (id: string, item: Partial<AdminEventItem>) => {
    setEvents((prev) => prev.map((e) => (e.id === id ? { ...e, ...item } : e)));
    addAuditLog('UPDATE', 'Events', item.title || id);

    try {
      await updateEventApi(id, item);
    } catch (e) {
      console.warn('Failed to update event in REST API:', e);
    }
  };

  const deleteEvent = async (id: string) => {
    const target = events.find((e) => e.id === id);
    setEvents((prev) => prev.filter((e) => e.id !== id));
    if (target) addAuditLog('DELETE', 'Events', target.title);

    try {
      await deleteEventApi(id);
    } catch (e) {
      console.warn('Failed to delete event from REST API:', e);
    }
  };

  const bulkDeleteEvents = (ids: string[]) => {
    setEvents((prev) => prev.filter((e) => !ids.includes(e.id)));
    ids.forEach((id) => deleteEventApi(id).catch(() => {}));
    addAuditLog('BULK_DELETE', 'Events', `${ids.length} Events`);
  };

  const bulkPublishEvents = (ids: string[], status: ContentStatus) => {
    setEvents((prev) => prev.map((e) => (ids.includes(e.id) ? { ...e, status } : e)));
    ids.forEach((id) => updateEventApi(id, { status }).catch(() => {}));
    addAuditLog(status === 'published' ? 'PUBLISH' : 'UNPUBLISH', 'Events', `${ids.length} Events`);
  };

  // Media
  const addMedia = async (item: Omit<MediaLibraryItem, 'id' | 'uploadedAt'>) => {
    const tempId = `med-${Date.now()}`;
    const newItem: MediaLibraryItem = {
      ...item,
      id: tempId,
      uploadedAt: new Date().toISOString().split('T')[0],
    };
    setMedia((prev) => [newItem, ...prev]);
    addAuditLog('CREATE', 'Media Library', newItem.title);

    try {
      const res = await createGalleryItemApi({
        title: item.title,
        category: item.category,
        imageUrl: item.url,
        url: item.url,
        type: item.type === 'video' ? 'video' : 'photo',
        status: item.status || 'published',
      });
      if (res?.data?.id) {
        setMedia((prev) => prev.map((m) => (m.id === tempId ? { ...m, id: res.data.id } : m)));
      }
    } catch (e) {
      console.warn('Failed to save gallery item to REST API:', e);
    }
  };

  const deleteMedia = async (id: string) => {
    const target = media.find((m) => m.id === id);
    setMedia((prev) => prev.filter((m) => m.id !== id));
    if (target) addAuditLog('DELETE', 'Media Library', target.title);

    try {
      await deleteGalleryItemApi(id);
    } catch (e) {
      console.warn('Failed to delete media item from REST API:', e);
    }
  };

  const bulkDeleteMedia = (ids: string[]) => {
    setMedia((prev) => prev.filter((m) => !ids.includes(m.id)));
    ids.forEach((id) => deleteGalleryItemApi(id).catch(() => {}));
    addAuditLog('BULK_DELETE', 'Media Library', `${ids.length} Media Assets`);
  };

  // Programs
  const addProgram = async (item: Omit<ProgramCMSItem, 'id'>) => {
    const tempId = `prog-${Date.now()}`;
    const newItem: ProgramCMSItem = { ...item, id: tempId };
    setPrograms((prev) => [newItem, ...prev]);
    addAuditLog('CREATE', 'Programs', newItem.title);
    try {
      const res = await createProgramApi(item);
      if (res?.data?.id) {
        setPrograms((prev) => prev.map((p) => (p.id === tempId ? { ...p, id: res.data.id } : p)));
      }
    } catch (e) { console.warn('API error:', e); }
  };

  const updateProgram = async (id: string, item: Partial<ProgramCMSItem>) => {
    setPrograms((prev) => prev.map((p) => (p.id === id ? { ...p, ...item } : p)));
    addAuditLog('UPDATE', 'Programs', item.title || id);
    try { await updateProgramApi(id, item); } catch (e) { console.warn('API error:', e); }
  };

  const deleteProgram = async (id: string) => {
    const target = programs.find((p) => p.id === id);
    setPrograms((prev) => prev.filter((p) => p.id !== id));
    if (target) addAuditLog('DELETE', 'Programs', target.title);
    try { await deleteProgramApi(id); } catch (e) { console.warn('API error:', e); }
  };

  // Achievements
  const addAchievement = async (item: Omit<AchievementCMSItem, 'id'>) => {
    const tempId = `ach-${Date.now()}`;
    const newItem: AchievementCMSItem = { ...item, id: tempId };
    setAchievements((prev) => [newItem, ...prev]);
    addAuditLog('CREATE', 'Achievements', newItem.title);
    try {
      const res = await createAchievementApi(item);
      if (res?.data?.id) {
        setAchievements((prev) => prev.map((a) => (a.id === tempId ? { ...a, id: res.data.id } : a)));
      }
    } catch (e) { console.warn('API error:', e); }
  };

  const updateAchievement = async (id: string, item: Partial<AchievementCMSItem>) => {
    setAchievements((prev) => prev.map((a) => (a.id === id ? { ...a, ...item } : a)));
    addAuditLog('UPDATE', 'Achievements', item.title || id);
    try { await updateAchievementApi(id, item); } catch (e) { console.warn('API error:', e); }
  };

  const deleteAchievement = async (id: string) => {
    const target = achievements.find((a) => a.id === id);
    setAchievements((prev) => prev.filter((a) => a.id !== id));
    if (target) addAuditLog('DELETE', 'Achievements', target.title);
    try { await deleteAchievementApi(id); } catch (e) { console.warn('API error:', e); }
  };

  // Stories
  const addStory = async (item: Omit<StoryCMSItem, 'id'>) => {
    const tempId = `sto-${Date.now()}`;
    const newItem: StoryCMSItem = { ...item, id: tempId };
    setStories((prev) => [newItem, ...prev]);
    addAuditLog('CREATE', 'Student Stories', newItem.name);
    try {
      const res = await createStoryApi(item);
      if (res?.data?.id) {
        setStories((prev) => prev.map((s) => (s.id === tempId ? { ...s, id: res.data.id } : s)));
      }
    } catch (e) { console.warn('API error:', e); }
  };

  const updateStory = async (id: string, item: Partial<StoryCMSItem>) => {
    setStories((prev) => prev.map((s) => (s.id === id ? { ...s, ...item } : s)));
    addAuditLog('UPDATE', 'Student Stories', item.name || id);
    try { await updateStoryApi(id, item); } catch (e) { console.warn('API error:', e); }
  };

  const deleteStory = async (id: string) => {
    const target = stories.find((s) => s.id === id);
    setStories((prev) => prev.filter((s) => s.id !== id));
    if (target) addAuditLog('DELETE', 'Student Stories', target.name);
    try { await deleteStoryApi(id); } catch (e) { console.warn('API error:', e); }
  };

  // Instructors
  const addInstructor = async (item: Omit<InstructorCMSItem, 'id'>) => {
    const tempId = `ins-${Date.now()}`;
    const newItem: InstructorCMSItem = { ...item, id: tempId };
    setInstructors((prev) => [newItem, ...prev]);
    addAuditLog('CREATE', 'Instructors', newItem.name);
    try {
      const res = await createInstructorApi(item);
      if (res?.data?.id) {
        setInstructors((prev) => prev.map((i) => (i.id === tempId ? { ...i, id: res.data.id } : i)));
      }
    } catch (e) { console.warn('API error:', e); }
  };

  const updateInstructor = async (id: string, item: Partial<InstructorCMSItem>) => {
    setInstructors((prev) => prev.map((i) => (i.id === id ? { ...i, ...item } : i)));
    addAuditLog('UPDATE', 'Instructors', item.name || id);
    try { await updateInstructorApi(id, item); } catch (e) { console.warn('API error:', e); }
  };

  const deleteInstructor = async (id: string) => {
    const target = instructors.find((i) => i.id === id);
    setInstructors((prev) => prev.filter((i) => i.id !== id));
    if (target) addAuditLog('DELETE', 'Instructors', target.name);
    try { await deleteInstructorApi(id); } catch (e) { console.warn('API error:', e); }
  };

  // Locations
  const addLocation = async (item: Omit<LocationCMSItem, 'id'>) => {
    const tempId = `loc-${Date.now()}`;
    const newItem: LocationCMSItem = { ...item, id: tempId };
    setLocations((prev) => [newItem, ...prev]);
    addAuditLog('CREATE', 'Locations', newItem.name);
    try {
      const res = await createLocationApi(item);
      if (res?.data?.id) {
        setLocations((prev) => prev.map((l) => (l.id === tempId ? { ...l, id: res.data.id } : l)));
      }
    } catch (e) { console.warn('API error:', e); }
  };

  const updateLocation = async (id: string, item: Partial<LocationCMSItem>) => {
    setLocations((prev) => prev.map((l) => (l.id === id ? { ...l, ...item } : l)));
    addAuditLog('UPDATE', 'Locations', item.name || id);
    try { await updateLocationApi(id, item); } catch (e) { console.warn('API error:', e); }
  };

  const deleteLocation = async (id: string) => {
    const target = locations.find((l) => l.id === id);
    setLocations((prev) => prev.filter((l) => l.id !== id));
    if (target) addAuditLog('DELETE', 'Locations', target.name);
    try { await deleteLocationApi(id); } catch (e) { console.warn('API error:', e); }
  };

  // FAQs
  const addFAQ = async (item: Omit<FAQCMSItem, 'id'>) => {
    const tempId = `faq-${Date.now()}`;
    const newItem: FAQCMSItem = { ...item, id: tempId };
    setFaqs((prev) => [...prev, newItem]);
    addAuditLog('CREATE', 'FAQs', newItem.question);
    try {
      const res = await createFaqApi(item);
      if (res?.data?.id) {
        setFaqs((prev) => prev.map((f) => (f.id === tempId ? { ...f, id: res.data.id } : f)));
      }
    } catch (e) { console.warn('API error:', e); }
  };

  const updateFAQ = async (id: string, item: Partial<FAQCMSItem>) => {
    setFaqs((prev) => prev.map((f) => (f.id === id ? { ...f, ...item } : f)));
    addAuditLog('UPDATE', 'FAQs', item.question || id);
    try { await updateFaqApi(id, item); } catch (e) { console.warn('API error:', e); }
  };

  const deleteFAQ = async (id: string) => {
    const target = faqs.find((f) => f.id === id);
    setFaqs((prev) => prev.filter((f) => f.id !== id));
    if (target) addAuditLog('DELETE', 'FAQs', target.question);
    try { await deleteFaqApi(id); } catch (e) { console.warn('API error:', e); }
  };

  // Settings
  const updateHeroBanners = async (banners: HeroBannerCMSItem[]) => {
    setHeroBanners(banners);
    addAuditLog('UPDATE', 'Hero Banners', 'Banner Configuration');
    try { await updateHeroBannersApi(banners); } catch (e) { console.warn('API error:', e); }
  };

  const updateHomepageSections = async (sections: HomepageSectionCMSItem[]) => {
    setHomepageSections(sections);
    addAuditLog('UPDATE', 'Homepage Structure', 'Section Ordering & Visibility');
    try { await updateHomepageSectionsApi(sections); } catch (e) { console.warn('API error:', e); }
  };

  const updateNavMenu = async (nav: NavMenuCMSItem[]) => {
    setNavMenu(nav);
    addAuditLog('UPDATE', 'Navigation Menu', 'Menu Configuration');
    try { await updateNavMenuApi(nav); } catch (e) { console.warn('API error:', e); }
  };

  const updateSEOSettings = async (settings: Partial<SEOSettingsCMS>) => {
    const newSeo = { ...seoSettings, ...settings };
    setSeoSettings(newSeo);
    addAuditLog('UPDATE', 'SEO Settings', 'Meta Tags & Analytics');
    try { await updateSEOSettingsApi(newSeo); } catch (e) { console.warn('API error:', e); }
  };

  const updateSiteSettings = async (settings: Partial<SiteSettingsCMS>) => {
    const newSettings = { ...siteSettings, ...settings };
    setSiteSettings(newSettings);
    addAuditLog('UPDATE', 'Site Settings', 'Global Contact & Info');
    try { await updateSiteSettingsApi(newSettings); } catch (e) { console.warn('API error:', e); }
  };

  // Reset
  const resetToDefaultData = () => {
    setAnnouncements(INITIAL_ANNOUNCEMENTS);
    setEvents(INITIAL_EVENTS);
    setMedia(INITIAL_MEDIA);
    setPrograms(INITIAL_PROGRAMS);
    setAchievements(INITIAL_ACHIEVEMENTS);
    setStories(INITIAL_STORIES);
    setInstructors(INITIAL_INSTRUCTORS);
    setLocations(INITIAL_LOCATIONS);
    setFaqs(INITIAL_FAQS);
    setHeroBanners(INITIAL_HERO_BANNERS);
    setHomepageSections(INITIAL_HOMEPAGE_SECTIONS);
    setNavMenu(INITIAL_NAV_MENU);
    setSeoSettings(INITIAL_SEO_SETTINGS);
    setSiteSettings(INITIAL_SITE_SETTINGS);
    setAuditLogs([]);

    Object.keys(localStorage)
      .filter((k) => k.startsWith(CMS_STORAGE_KEY_PREFIX))
      .forEach((k) => localStorage.removeItem(k));
  };

  return (
    <AdminCMSContext.Provider
      value={{
        announcements,
        events,
        media,
        programs,
        achievements,
        stories,
        instructors,
        locations,
        faqs,
        heroBanners,
        homepageSections,
        navMenu,
        seoSettings,
        siteSettings,
        auditLogs,

        addAnnouncement,
        updateAnnouncement,
        deleteAnnouncement,
        bulkDeleteAnnouncements,
        bulkPublishAnnouncements,

        addEvent,
        updateEvent,
        deleteEvent,
        bulkDeleteEvents,
        bulkPublishEvents,

        addMedia,
        deleteMedia,
        bulkDeleteMedia,

        addProgram,
        updateProgram,
        deleteProgram,

        addAchievement,
        updateAchievement,
        deleteAchievement,

        addStory,
        updateStory,
        deleteStory,

        addInstructor,
        updateInstructor,
        deleteInstructor,

        addLocation,
        updateLocation,
        deleteLocation,

        addFAQ,
        updateFAQ,
        deleteFAQ,

        updateHeroBanners,
        updateHomepageSections,
        updateNavMenu,
        updateSEOSettings,
        updateSiteSettings,

        resetToDefaultData,
      }}
    >
      {children}
    </AdminCMSContext.Provider>
  );
};

export const useAdminCMS = (): AdminCMSContextType => {
  const context = useContext(AdminCMSContext);
  if (!context) {
    throw new Error('useAdminCMS must be used within an AdminCMSProvider');
  }
  return context;
};
