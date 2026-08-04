// API Client Service for FSKAI Admin Dashboard & Public API

const API_BASE_URL = '/api';

export interface ApiQueryOptions {
  search?: string;
  category?: string;
  status?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  error?: string;
}

export function getAuthToken(): string | null {
  return localStorage.getItem('fskai_admin_token');
}

export function setAuthToken(token: string) {
  localStorage.setItem('fskai_admin_token', token);
}

export function removeAuthToken() {
  localStorage.removeItem('fskai_admin_token');
}

async function fetchWithAuth<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getAuthToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const json = await response.json();

  if (!response.ok) {
    throw new Error(json.error || `HTTP error! status: ${response.status}`);
  }

  return json;
}

// ==========================================
// AUTH API
// ==========================================
export async function loginAdminApi(email: string, password: string) {
  const res = await fetch(`${API_BASE_URL}/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Invalid credentials');
  }
  if (data.token) {
    setAuthToken(data.token);
  }
  return data;
}

export async function getAdminMeApi() {
  return fetchWithAuth<any>('/admin/me');
}

export async function updateAdminProfileApi(profileData: any) {
  return fetchWithAuth<any>('/admin/profile', {
    method: 'PUT',
    body: JSON.stringify(profileData),
  });
}

export async function getAllAdminsApi() {
  return fetchWithAuth<any>('/admin/users');
}

export async function createAdminUserApi(adminData: any) {
  return fetchWithAuth<any>('/admin/users', {
    method: 'POST',
    body: JSON.stringify(adminData),
  });
}

export async function updateAdminUserApi(id: string, adminData: any) {
  return fetchWithAuth<any>(`/admin/users/${id}`, {
    method: 'PUT',
    body: JSON.stringify(adminData),
  });
}

export async function deleteAdminUserApi(id: string) {
  return fetchWithAuth<any>(`/admin/users/${id}`, {
    method: 'DELETE',
  });
}

// ==========================================
// DASHBOARD STATS API
// ==========================================
export async function getDashboardStatsApi() {
  return fetchWithAuth<any>('/admin/stats');
}

// ==========================================
// MEMBERS & APPLICATIONS API
// ==========================================
export async function getMembersApi(params: ApiQueryOptions = {}) {
  const query = new URLSearchParams();
  if (params.search) query.append('search', params.search);
  if (params.status) query.append('status', params.status);
  if (params.page) query.append('page', params.page.toString());
  if (params.limit) query.append('limit', params.limit.toString());
  if (params.sortBy) query.append('sortBy', params.sortBy);
  if (params.sortOrder) query.append('sortOrder', params.sortOrder);

  return fetchWithAuth<PaginatedResponse<any>>(`/admin/members?${query.toString()}`);
}

export async function createMemberApi(memberData: any) {
  return fetchWithAuth<any>('/admin/members', {
    method: 'POST',
    body: JSON.stringify(memberData),
  });
}

export async function updateMemberApi(id: string, memberData: any) {
  return fetchWithAuth<any>(`/admin/members/${id}`, {
    method: 'PUT',
    body: JSON.stringify(memberData),
  });
}

export async function deleteMemberApi(id: string) {
  return fetchWithAuth<any>(`/admin/members/${id}`, {
    method: 'DELETE',
  });
}

// ==========================================
// EVENTS API
// ==========================================
export async function getEventsApi(params: ApiQueryOptions = {}) {
  const query = new URLSearchParams();
  if (params.search) query.append('search', params.search);
  if (params.category) query.append('category', params.category);
  if (params.status) query.append('status', params.status);
  if (params.page) query.append('page', params.page.toString());
  if (params.limit) query.append('limit', params.limit.toString());

  return fetchWithAuth<PaginatedResponse<any>>(`/admin/events?${query.toString()}`);
}

export async function createEventApi(eventData: any) {
  return fetchWithAuth<any>('/admin/events', {
    method: 'POST',
    body: JSON.stringify(eventData),
  });
}

export async function updateEventApi(id: string, eventData: any) {
  return fetchWithAuth<any>(`/admin/events/${id}`, {
    method: 'PUT',
    body: JSON.stringify(eventData),
  });
}

export async function deleteEventApi(id: string) {
  return fetchWithAuth<any>(`/admin/events/${id}`, {
    method: 'DELETE',
  });
}

// ==========================================
// GALLERY API
// ==========================================
export async function getGalleryApi(params: ApiQueryOptions = {}) {
  const query = new URLSearchParams();
  if (params.search) query.append('search', params.search);
  if (params.category) query.append('category', params.category);
  if (params.page) query.append('page', params.page.toString());
  if (params.limit) query.append('limit', params.limit.toString());

  return fetchWithAuth<PaginatedResponse<any>>(`/admin/gallery?${query.toString()}`);
}

export async function createGalleryApi(galleryData: any) {
  return fetchWithAuth<any>('/admin/gallery', {
    method: 'POST',
    body: JSON.stringify(galleryData),
  });
}

export const createGalleryItemApi = createGalleryApi;

export async function updateGalleryApi(id: string, galleryData: any) {
  return fetchWithAuth<any>(`/admin/gallery/${id}`, {
    method: 'PUT',
    body: JSON.stringify(galleryData),
  });
}

export async function deleteGalleryApi(id: string) {
  return fetchWithAuth<any>(`/admin/gallery/${id}`, {
    method: 'DELETE',
  });
}

export const deleteGalleryItemApi = deleteGalleryApi;

// ==========================================
// ANNOUNCEMENTS API
// ==========================================
export async function getAnnouncementsApi(params: ApiQueryOptions = {}) {
  const query = new URLSearchParams();
  if (params.search) query.append('search', params.search);
  if (params.status) query.append('status', params.status);
  if (params.page) query.append('page', params.page.toString());
  if (params.limit) query.append('limit', params.limit.toString());

  return fetchWithAuth<PaginatedResponse<any>>(`/admin/announcements?${query.toString()}`);
}

export async function createAnnouncementApi(announcementData: any) {
  return fetchWithAuth<any>('/admin/announcements', {
    method: 'POST',
    body: JSON.stringify(announcementData),
  });
}

export async function updateAnnouncementApi(id: string, announcementData: any) {
  return fetchWithAuth<any>(`/admin/announcements/${id}`, {
    method: 'PUT',
    body: JSON.stringify(announcementData),
  });
}

export async function deleteAnnouncementApi(id: string) {
  return fetchWithAuth<any>(`/admin/announcements/${id}`, {
    method: 'DELETE',
  });
}

// ==========================================
// CONTACTS API
// ==========================================
export async function getContactsApi(params: ApiQueryOptions = {}) {
  const query = new URLSearchParams();
  if (params.search) query.append('search', params.search);
  if (params.status) query.append('status', params.status);
  if (params.page) query.append('page', params.page.toString());
  if (params.limit) query.append('limit', params.limit.toString());

  return fetchWithAuth<PaginatedResponse<any>>(`/admin/contacts?${query.toString()}`);
}

export async function createContactApi(contactData: any) {
  return fetchWithAuth<any>('/admin/contacts', {
    method: 'POST',
    body: JSON.stringify(contactData),
  });
}

export async function updateContactApi(id: string, contactData: any) {
  return fetchWithAuth<any>(`/admin/contacts/${id}`, {
    method: 'PUT',
    body: JSON.stringify(contactData),
  });
}

export async function deleteContactApi(id: string) {
  return fetchWithAuth<any>(`/admin/contacts/${id}`, {
    method: 'DELETE',
  });
}

// ==========================================
// SITE SETTINGS / ACADEMY CONFIG API
// ==========================================
export async function getSiteSettingsApi() {
  const res = await fetch(`${API_BASE_URL}/academy`);
  return res.json();
}

export async function updateSiteSettingsApi(data: any) {
  return fetchWithAuth<any>('/admin/academy', {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

// ==========================================
// HERO BANNERS API
// ==========================================
export async function getHeroBannersApi() {
  const res = await fetch(`${API_BASE_URL}/public/hero-banners`);
  return res.json();
}

export async function updateHeroBannersApi(data: any) {
  return fetchWithAuth<any>('/admin/hero-banners', {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

// ==========================================
// HOMEPAGE SECTIONS API
// ==========================================
export async function getHomepageSectionsApi() {
  const res = await fetch(`${API_BASE_URL}/public/homepage-sections`);
  return res.json();
}

export async function updateHomepageSectionsApi(data: any) {
  return fetchWithAuth<any>('/admin/homepage-sections', {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

// ==========================================
// NAV MENU API
// ==========================================
export async function getNavMenuApi() {
  const res = await fetch(`${API_BASE_URL}/public/nav-menu`);
  return res.json();
}

export async function updateNavMenuApi(data: any) {
  return fetchWithAuth<any>('/admin/nav-menu', {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

// ==========================================
// SEO SETTINGS API
// ==========================================
export async function getSEOSettingsApi() {
  const res = await fetch(`${API_BASE_URL}/public/seo`);
  return res.json();
}

export async function updateSEOSettingsApi(data: any) {
  return fetchWithAuth<any>('/admin/seo', {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

// ==========================================
// PROGRAMS API
// ==========================================
export async function getProgramsApi() {
  return fetchWithAuth<PaginatedResponse<any>>('/admin/programs?limit=100');
}
export async function createProgramApi(data: any) {
  return fetchWithAuth<any>('/admin/programs', { method: 'POST', body: JSON.stringify(data) });
}
export async function updateProgramApi(id: string, data: any) {
  return fetchWithAuth<any>(`/admin/programs/${id}`, { method: 'PUT', body: JSON.stringify(data) });
}
export async function deleteProgramApi(id: string) {
  return fetchWithAuth<any>(`/admin/programs/${id}`, { method: 'DELETE' });
}

// ==========================================
// ACHIEVEMENTS API
// ==========================================
export async function getAchievementsApi() {
  return fetchWithAuth<PaginatedResponse<any>>('/admin/achievements?limit=100');
}
export async function createAchievementApi(data: any) {
  return fetchWithAuth<any>('/admin/achievements', { method: 'POST', body: JSON.stringify(data) });
}
export async function updateAchievementApi(id: string, data: any) {
  return fetchWithAuth<any>(`/admin/achievements/${id}`, { method: 'PUT', body: JSON.stringify(data) });
}
export async function deleteAchievementApi(id: string) {
  return fetchWithAuth<any>(`/admin/achievements/${id}`, { method: 'DELETE' });
}

// ==========================================
// STORIES API
// ==========================================
export async function getStoriesApi() {
  return fetchWithAuth<PaginatedResponse<any>>('/admin/stories?limit=100');
}
export async function createStoryApi(data: any) {
  return fetchWithAuth<any>('/admin/stories', { method: 'POST', body: JSON.stringify(data) });
}
export async function updateStoryApi(id: string, data: any) {
  return fetchWithAuth<any>(`/admin/stories/${id}`, { method: 'PUT', body: JSON.stringify(data) });
}
export async function deleteStoryApi(id: string) {
  return fetchWithAuth<any>(`/admin/stories/${id}`, { method: 'DELETE' });
}

// ==========================================
// INSTRUCTORS API
// ==========================================
export async function getInstructorsApi() {
  return fetchWithAuth<PaginatedResponse<any>>('/admin/instructors?limit=100');
}
export async function createInstructorApi(data: any) {
  return fetchWithAuth<any>('/admin/instructors', { method: 'POST', body: JSON.stringify(data) });
}
export async function updateInstructorApi(id: string, data: any) {
  return fetchWithAuth<any>(`/admin/instructors/${id}`, { method: 'PUT', body: JSON.stringify(data) });
}
export async function deleteInstructorApi(id: string) {
  return fetchWithAuth<any>(`/admin/instructors/${id}`, { method: 'DELETE' });
}

// ==========================================
// LOCATIONS API
// ==========================================
export async function getLocationsApi() {
  return fetchWithAuth<PaginatedResponse<any>>('/admin/locations?limit=100');
}
export async function createLocationApi(data: any) {
  return fetchWithAuth<any>('/admin/locations', { method: 'POST', body: JSON.stringify(data) });
}
export async function updateLocationApi(id: string, data: any) {
  return fetchWithAuth<any>(`/admin/locations/${id}`, { method: 'PUT', body: JSON.stringify(data) });
}
export async function deleteLocationApi(id: string) {
  return fetchWithAuth<any>(`/admin/locations/${id}`, { method: 'DELETE' });
}

// ==========================================
// FAQS API
// ==========================================
export async function getFaqsApi() {
  return fetchWithAuth<PaginatedResponse<any>>('/admin/faqs?limit=100');
}
export async function createFaqApi(data: any) {
  return fetchWithAuth<any>('/admin/faqs', { method: 'POST', body: JSON.stringify(data) });
}
export async function updateFaqApi(id: string, data: any) {
  return fetchWithAuth<any>(`/admin/faqs/${id}`, { method: 'PUT', body: JSON.stringify(data) });
}
export async function deleteFaqApi(id: string) {
  return fetchWithAuth<any>(`/admin/faqs/${id}`, { method: 'DELETE' });
}

// ==========================================
// IMAGE UPLOAD API
// ==========================================
export async function uploadImageApi(filename: string, fileData: string) {
  return fetchWithAuth<{ success: boolean; url: string; filename: string }>('/admin/upload', {
    method: 'POST',
    body: JSON.stringify({ filename, fileData }),
  });
}

// ==========================================
// ACTIVITY LOGS API
// ==========================================
export interface AuditLogItem {
  id: string;
  adminName: string;
  adminEmail: string;
  adminRole: string;
  adminAvatar?: string;
  actionType: string;
  module: string;
  description: string;
  affectedRecordId?: string;
  ipAddress?: string;
  browser?: string;
  os?: string;
  oldValue?: any;
  newValue?: any;
  createdAt: string;
}

export interface AuditLogQueryParams {
  search?: string;
  admin?: string;
  role?: string;
  module?: string;
  actionType?: string;
  startDate?: string;
  endDate?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export async function getAuditLogsApi(params: AuditLogQueryParams = {}) {
  const query = new URLSearchParams();
  if (params.search) query.append('search', params.search);
  if (params.admin) query.append('admin', params.admin);
  if (params.role) query.append('role', params.role);
  if (params.module) query.append('module', params.module);
  if (params.actionType) query.append('actionType', params.actionType);
  if (params.startDate) query.append('startDate', params.startDate);
  if (params.endDate) query.append('endDate', params.endDate);
  if (params.page) query.append('page', params.page.toString());
  if (params.limit) query.append('limit', params.limit.toString());
  if (params.sortBy) query.append('sortBy', params.sortBy);
  if (params.sortOrder) query.append('sortOrder', params.sortOrder);

  return fetchWithAuth<PaginatedResponse<AuditLogItem>>(`/admin/logs?${query.toString()}`);
}

export async function getAuditLogStatsApi() {
  return fetchWithAuth<{ success: boolean; stats: { today: number; thisWeek: number; thisMonth: number; total: number } }>('/admin/logs/stats');
}

export async function deleteAuditLogApi(id: string) {
  return fetchWithAuth<{ success: boolean; message?: string }>(`/admin/logs/${id}`, { method: 'DELETE' });
}

export async function clearAuditLogsApi() {
  return fetchWithAuth<{ success: boolean; message?: string }>('/admin/logs', { method: 'DELETE' });
}
