// API Client Service for FSKAI Admin Dashboard & Public API

const rawConfiguredApiBase = (import.meta.env?.VITE_API_BASE_URL || '')
  .trim()
  .replace(/\/+$/, '');

export const API_BASE_URL = rawConfiguredApiBase
  ? rawConfiguredApiBase.endsWith('/api')
    ? rawConfiguredApiBase
    : `${rawConfiguredApiBase}/api`
  : '/api';

const API_ORIGIN = rawConfiguredApiBase
  ? rawConfiguredApiBase.replace(/\/api$/, '')
  : '';

export function resolveApiAssetUrl(url: string): string {
  if (!url) return url;
  if (API_ORIGIN && (url.startsWith('/api/') || url.startsWith('/uploads/'))) {
    return `${API_ORIGIN}${url}`;
  }
  return url;
}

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

// Keep admin JWT strictly in JS memory (never localStorage/sessionStorage)
let inMemoryAuthToken: string | null = null;
let onUnauthorizedCallback: (() => void) | null = null;

// Clean up any legacy persisted tokens from earlier versions
try {
  if (typeof window !== 'undefined' && window.localStorage) {
    window.localStorage.removeItem('fskai_admin_token');
    window.localStorage.removeItem('fskai_admin_user_session');
  }
} catch {
  // Ignore storage restrictions
}

export function setUnauthorizedHandler(handler: (() => void) | null) {
  onUnauthorizedCallback = handler;
}

export function getAuthToken(): string | null {
  return inMemoryAuthToken;
}

export function setAuthToken(token: string) {
  inMemoryAuthToken = token;
}

export function removeAuthToken() {
  inMemoryAuthToken = null;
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

  if (response.status === 401) {
    removeAuthToken();
    if (onUnauthorizedCallback) {
      onUnauthorizedCallback();
    }
  }

  const json = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(json.error || `HTTP error! status: ${response.status}`);
  }

  return json;
}

// ==========================================
// PUBLIC CONTENT READ APIS (No auth required)
// ==========================================
export async function getPublicEventsApi() {
  const res = await fetch(`${API_BASE_URL}/public/events?limit=100`);
  return res.json();
}

export async function getPublicGalleryApi() {
  const res = await fetch(`${API_BASE_URL}/public/gallery?limit=100`);
  return res.json();
}

export async function getPublicAnnouncementsApi() {
  const res = await fetch(`${API_BASE_URL}/public/announcements?limit=100`);
  return res.json();
}

export async function getPublicProgramsApi() {
  const res = await fetch(`${API_BASE_URL}/public/programs?limit=100`);
  return res.json();
}

export async function getPublicAchievementsApi() {
  const res = await fetch(`${API_BASE_URL}/public/achievements?limit=100`);
  return res.json();
}

export async function getPublicStoriesApi() {
  const res = await fetch(`${API_BASE_URL}/public/stories?limit=100`);
  return res.json();
}

export async function getPublicInstructorsApi() {
  const res = await fetch(`${API_BASE_URL}/public/instructors?limit=100`);
  return res.json();
}

export async function getPublicLocationsApi() {
  const res = await fetch(`${API_BASE_URL}/public/locations?limit=100`);
  return res.json();
}

export async function getPublicFaqsApi() {
  const res = await fetch(`${API_BASE_URL}/public/faqs?limit=100`);
  return res.json();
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
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Invalid credentials');
  }
  if (data.token) {
    setAuthToken(data.token);
  }
  return data;
}

export async function logoutAdminApi() {
  try {
    if (getAuthToken()) {
      await fetchWithAuth<any>('/admin/logout', { method: 'POST' });
    }
  } catch {
    // Always clear local token even if server request fails
  } finally {
    removeAuthToken();
  }
}

export async function getAdminMeApi() {
  return fetchWithAuth<any>('/admin/me');
}

export async function updateAdminProfileApi(profileData: any) {
  const res = await fetchWithAuth<any>('/admin/profile', {
    method: 'PUT',
    body: JSON.stringify(profileData),
  });
  if (res?.token) {
    setAuthToken(res.token);
  }
  return res;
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

// ==========================================
// ADMISSION APPLICATIONS API
// ==========================================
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
  changedAt: string;
  changedBy: string;
  changedByEmail?: string;
  note?: string;
}

export interface AdmissionApplicationRecord {
  id: string;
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
  statusHistory?: AdmissionStatusHistoryEntry[];
  adminNotes?: string;
  notificationStatus?: {
    emailSent: boolean;
    whatsappSent: boolean;
    note?: string;
  };
  submittedAt: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface SubmitAdmissionPayload {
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
  website?: string; // honeypot
}

export interface SubmitAdmissionResponse {
  success: boolean;
  message: string;
  applicationId: string;
  submittedAt: string;
  status: AdmissionStatus;
  application?: Partial<AdmissionApplicationRecord>;
  notification?: {
    emailSent: boolean;
    whatsappSent: boolean;
  };
  error?: string;
  fieldErrors?: Record<string, string>;
}

export interface AdmissionStatsCounts {
  total: number;
  new: number;
  underReview: number;
  onHold: number;
  approved: number;
  rejected: number;
  contacted: number;
}

export interface AdmissionStatsResponse {
  success: boolean;
  stats: AdmissionStatsCounts;
  database?: 'mongodb' | 'fallback';
  databaseReason?: string;
}

export interface AdmissionListResponse extends PaginatedResponse<AdmissionApplicationRecord> {
  stats?: AdmissionStatsCounts;
  database?: 'mongodb' | 'fallback';
  databaseReason?: string;
}

export interface AdmissionQueryOptions extends ApiQueryOptions {
  dateFrom?: string;
  dateTo?: string;
  sort?: 'newest' | 'oldest';
}

export interface AdmissionRealtimeEvent {
  event: 'connected' | 'mode' | 'admission:created' | 'admission:updated' | 'admission:deleted';
  mode?: 'serverless' | 'sse';
  pollIntervalMs?: number;
  id?: string;
  applicationId?: string;
  status?: AdmissionStatus;
  application?: AdmissionApplicationRecord;
  revision?: number;
  timestamp?: string;
}

export async function submitAdmissionApplicationApi(
  payload: SubmitAdmissionPayload
): Promise<SubmitAdmissionResponse> {
  const response = await fetch(`${API_BASE_URL}/admissions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const json = await response.json().catch(() => ({}));
  if (!response.ok || !json.success) {
    const err: any = new Error(json.error || `Submission failed (HTTP ${response.status})`);
    err.fieldErrors = json.fieldErrors;
    throw err;
  }
  return json as SubmitAdmissionResponse;
}

export async function getAdmissionsApi(params: AdmissionQueryOptions = {}) {
  const query = new URLSearchParams();
  if (params.search) query.append('search', params.search);
  if (params.status) query.append('status', params.status);
  if (params.dateFrom) query.append('dateFrom', params.dateFrom);
  if (params.dateTo) query.append('dateTo', params.dateTo);
  if (params.dateFrom || params.dateTo) {
    query.append('tzOffset', String(new Date().getTimezoneOffset()));
  }
  if (params.sort) query.append('sort', params.sort);
  if (params.page) query.append('page', params.page.toString());
  if (params.limit) query.append('limit', params.limit.toString());
  return fetchWithAuth<AdmissionListResponse>(
    `/admin/admissions?${query.toString()}`,
    { cache: 'no-store' }
  );
}

export async function getAdmissionStatsApi() {
  return fetchWithAuth<AdmissionStatsResponse>('/admin/admissions/stats', { cache: 'no-store' });
}

export async function getAdmissionByIdApi(id: string) {
  return fetchWithAuth<{ success: boolean; data: AdmissionApplicationRecord }>(
    `/admin/admissions/${id}`,
    { cache: 'no-store' }
  );
}

export async function updateAdmissionApi(
  id: string,
  payload: { status?: AdmissionStatus; adminNotes?: string; statusNote?: string }
) {
  return fetchWithAuth<{
    success: boolean;
    message?: string;
    data: AdmissionApplicationRecord;
    stats?: AdmissionStatsCounts;
  }>(`/admin/admissions/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}

export async function deleteAdmissionApi(id: string) {
  return fetchWithAuth<{
    success: boolean;
    message?: string;
    stats?: AdmissionStatsCounts;
  }>(`/admin/admissions/${id}`, {
    method: 'DELETE',
  });
}

/**
 * Authenticated real-time Server-Sent Events subscription for Admin Admission updates.
 * Uses Authorization: Bearer header via streaming fetch (never exposes JWT in URLs)
 * with automatic exponential-backoff reconnect on persistent servers and clean
 * visibility-aware sync polling on stateless serverless deployments.
 */
export function subscribeToAdmissionsStream(handlers: {
  onEvent: (payload: AdmissionRealtimeEvent) => void;
  onReconnect?: () => void;
  onPollSync?: () => void;
}): () => void {
  let closed = false;
  let hasConnectedOnce = false;
  let retryDelayMs = 2000;
  let reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  let pollTimer: ReturnType<typeof setInterval> | null = null;
  let controller: AbortController | null = null;

  const startServerlessPolling = (intervalMs = 8000) => {
    if (closed || pollTimer) return;
    const safeInterval = Math.max(5000, Math.min(30000, intervalMs));
    pollTimer = setInterval(() => {
      if (closed) return;
      if (typeof document !== 'undefined' && document.visibilityState !== 'visible') return;
      if (!getAuthToken()) return;
      handlers.onPollSync?.();
    }, safeInterval);
  };

  const connect = async () => {
    if (closed) return;
    const token = getAuthToken();
    if (!token) return;

    let switchedToServerless = false;
    controller = new AbortController();
    try {
      const response = await fetch(`${API_BASE_URL}/admin/admissions/stream`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'text/event-stream',
        },
        cache: 'no-store',
        signal: controller.signal,
      });

      if (response.status === 401 || response.status === 403) {
        return;
      }
      if (!response.ok || !response.body) {
        throw new Error(`Stream connection failed (HTTP ${response.status})`);
      }

      if (hasConnectedOnce) {
        handlers.onReconnect?.();
      }
      hasConnectedOnce = true;
      retryDelayMs = 2000;

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      while (!closed) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        let boundaryIndex = buffer.indexOf('\n\n');
        while (boundaryIndex !== -1) {
          const rawFrame = buffer.slice(0, boundaryIndex);
          buffer = buffer.slice(boundaryIndex + 2);

          let eventName = 'message';
          const dataLines: string[] = [];
          for (const line of rawFrame.split('\n')) {
            if (line.startsWith('event:')) {
              eventName = line.slice(6).trim();
            } else if (line.startsWith('data:')) {
              dataLines.push(line.slice(5).trim());
            }
          }

          if (dataLines.length > 0) {
            try {
              const parsed = JSON.parse(dataLines.join('\n'));
              const resolvedEvent = (parsed.event || eventName) as AdmissionRealtimeEvent['event'];
              if (resolvedEvent === 'mode' && parsed.mode === 'serverless') {
                switchedToServerless = true;
                startServerlessPolling(parsed.pollIntervalMs || 8000);
              } else {
                handlers.onEvent({
                  event: resolvedEvent,
                  ...parsed,
                });
              }
            } catch {
              // Ignore malformed heartbeat/frame
            }
          }

          boundaryIndex = buffer.indexOf('\n\n');
        }
      }
    } catch {
      // Fall through to safe reconnect if not explicitly closed
    }

    if (!closed && !switchedToServerless) {
      reconnectTimer = setTimeout(() => {
        retryDelayMs = Math.min(15000, retryDelayMs * 2);
        connect();
      }, retryDelayMs);
    }
  };

  connect();

  return () => {
    closed = true;
    if (reconnectTimer) clearTimeout(reconnectTimer);
    if (pollTimer) clearInterval(pollTimer);
    controller?.abort();
  };
}

// ==========================================
// REAL-TIME MEDIA MANAGEMENT SYSTEM API
// ==========================================
export type ManagedMediaStorageProvider =
  | 'cloudinary'
  | 'mongodb_gridfs'
  | 'local_preview'
  | 'external_seed';

export type ManagedMediaVisibility = 'published' | 'hidden' | 'draft';

export interface MediaSlotUsageRef {
  key: string;
  label: string;
  page: string;
  mode: 'single' | 'multiple';
}

export interface ManagedMediaAsset {
  id: string;
  mediaId: string;
  title: string;
  caption: string;
  description: string;
  altText: string;
  category: string;
  tags: string[];
  sectionSlots: string[];
  visibility: ManagedMediaVisibility;
  displayOrder: number;
  url: string;
  optimizedUrl: string;
  thumbnailUrl: string;
  storageProvider: ManagedMediaStorageProvider;
  storagePublicId?: string;
  mimeType: string;
  format: string;
  bytes: number;
  width: number;
  height: number;
  originalFilename: string;
  version: number;
  inUse?: boolean;
  usedInSlots?: MediaSlotUsageRef[];
  uploadedBy?: { id?: string; name?: string; email?: string };
  updatedBy?: { id?: string; name?: string; email?: string };
  createdAt: string;
  updatedAt: string;
}

export interface MediaStorageStatusInfo {
  provider: ManagedMediaStorageProvider;
  label: string;
  isCloudPermanent: boolean;
  cloudinaryConfigured: boolean;
  mongoGridFsAvailable: boolean;
  missingRecommendedSecrets: string[];
}

export interface WebsiteMediaSlotItem {
  key: string;
  label: string;
  page: string;
  mode: 'single' | 'multiple';
  category: string;
  recommendedSize: string;
  description: string;
  defaultUrl: string;
  defaultTitle: string;
  defaultAlt: string;
  defaultCaption: string;
  assignedCount: number;
  assignedMedia: ManagedMediaAsset[];
}

export interface AdminMediaStatsResponse {
  success: boolean;
  stats: {
    totalImages: number;
    uploadedCount: number;
    inUseCount: number;
    unusedCount: number;
    totalBytes: number;
    categoryCounts: Record<string, number>;
    totalWebsiteSlots: number;
    recentlyUploaded: ManagedMediaAsset[];
    recentlyModified: ManagedMediaAsset[];
  };
  storage: MediaStorageStatusInfo;
  revision: number;
}

export interface PublicMediaResponse {
  success: boolean;
  revision: number;
  data: ManagedMediaAsset[];
  slots: Record<string, ManagedMediaAsset>;
  collections: Record<string, ManagedMediaAsset[]>;
}

export async function getPublicMediaApi(): Promise<PublicMediaResponse> {
  const res = await fetch(`${API_BASE_URL}/public/media?t=${Date.now()}`, {
    cache: 'no-store',
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(json.error || 'Failed to load website media');
  }
  return json as PublicMediaResponse;
}

export interface AdminMediaQueryOptions {
  search?: string;
  category?: string;
  slot?: string;
  visibility?: string;
  usage?: 'all' | 'in_use' | 'unused';
  sortBy?: 'createdAt' | 'updatedAt' | 'title' | 'bytes' | 'displayOrder';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

export async function getAdminMediaListApi(params: AdminMediaQueryOptions = {}) {
  const query = new URLSearchParams();
  if (params.search) query.append('search', params.search);
  if (params.category) query.append('category', params.category);
  if (params.slot) query.append('slot', params.slot);
  if (params.visibility) query.append('visibility', params.visibility);
  if (params.usage) query.append('usage', params.usage);
  if (params.sortBy) query.append('sortBy', params.sortBy);
  if (params.sortOrder) query.append('sortOrder', params.sortOrder);
  if (params.page) query.append('page', String(params.page));
  if (params.limit) query.append('limit', String(params.limit));

  return fetchWithAuth<
    PaginatedResponse<ManagedMediaAsset> & {
      storage: MediaStorageStatusInfo;
      categories: string[];
    }
  >(`/admin/media?${query.toString()}`);
}

export async function getAdminMediaStatsApi() {
  return fetchWithAuth<AdminMediaStatsResponse>('/admin/media/stats');
}

export async function getAdminMediaSlotsApi() {
  return fetchWithAuth<{
    success: boolean;
    data: WebsiteMediaSlotItem[];
    categories: string[];
    storage: MediaStorageStatusInfo;
  }>('/admin/media/slots');
}

export async function uploadAdminMediaFilesApi(
  files: File[],
  metadata: {
    title?: string;
    category?: string;
    caption?: string;
    description?: string;
    altText?: string;
    tags?: string;
    visibility?: ManagedMediaVisibility;
    sectionSlots?: string[];
  },
  onProgress?: (percent: number) => void
): Promise<{
  success: boolean;
  message: string;
  data: ManagedMediaAsset[];
  failedFiles?: { filename: string; error: string }[];
  revision: number;
  storage: MediaStorageStatusInfo;
}> {
  return new Promise((resolve, reject) => {
    const formData = new FormData();
    files.forEach((file) => formData.append('files', file));
    if (metadata.title) formData.append('title', metadata.title);
    if (metadata.category) formData.append('category', metadata.category);
    if (metadata.caption) formData.append('caption', metadata.caption);
    if (metadata.description) formData.append('description', metadata.description);
    if (metadata.altText) formData.append('altText', metadata.altText);
    if (metadata.tags) formData.append('tags', metadata.tags);
    if (metadata.visibility) formData.append('visibility', metadata.visibility);
    if (metadata.sectionSlots && metadata.sectionSlots.length > 0) {
      formData.append('sectionSlots', metadata.sectionSlots.join(','));
    }

    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${API_BASE_URL}/admin/media/upload`);
    const token = getAuthToken();
    if (token) {
      xhr.setRequestHeader('Authorization', `Bearer ${token}`);
    }

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable && onProgress) {
        onProgress(Math.round((event.loaded / event.total) * 100));
      }
    };

    xhr.onload = () => {
      let json: any = {};
      try {
        json = JSON.parse(xhr.responseText || '{}');
      } catch {
        json = {};
      }
      if (xhr.status === 401) {
        removeAuthToken();
        if (onUnauthorizedCallback) onUnauthorizedCallback();
      }
      if (xhr.status >= 200 && xhr.status < 300 && json.success) {
        if (onProgress) onProgress(100);
        resolve(json);
      } else {
        reject(new Error(json.error || `Upload failed (HTTP ${xhr.status})`));
      }
    };

    xhr.onerror = () => reject(new Error('Network error while uploading image files.'));
    xhr.send(formData);
  });
}

export async function replaceAdminMediaFileApi(
  mediaId: string,
  file: File,
  onProgress?: (percent: number) => void
): Promise<{
  success: boolean;
  message: string;
  data: ManagedMediaAsset;
  revision: number;
}> {
  return new Promise((resolve, reject) => {
    const formData = new FormData();
    formData.append('file', file);

    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${API_BASE_URL}/admin/media/${encodeURIComponent(mediaId)}/replace`);
    const token = getAuthToken();
    if (token) {
      xhr.setRequestHeader('Authorization', `Bearer ${token}`);
    }

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable && onProgress) {
        onProgress(Math.round((event.loaded / event.total) * 100));
      }
    };

    xhr.onload = () => {
      let json: any = {};
      try {
        json = JSON.parse(xhr.responseText || '{}');
      } catch {
        json = {};
      }
      if (xhr.status === 401) {
        removeAuthToken();
        if (onUnauthorizedCallback) onUnauthorizedCallback();
      }
      if (xhr.status >= 200 && xhr.status < 300 && json.success) {
        if (onProgress) onProgress(100);
        resolve(json);
      } else {
        reject(new Error(json.error || `Image replacement failed (HTTP ${xhr.status})`));
      }
    };

    xhr.onerror = () => reject(new Error('Network error while replacing image.'));
    xhr.send(formData);
  });
}

export async function updateAdminMediaDetailsApi(
  mediaId: string,
  payload: {
    title?: string;
    caption?: string;
    description?: string;
    altText?: string;
    category?: string;
    tags?: string[] | string;
    visibility?: ManagedMediaVisibility;
    displayOrder?: number;
    sectionSlots?: string[];
  }
) {
  return fetchWithAuth<{
    success: boolean;
    message: string;
    data: ManagedMediaAsset;
    revision: number;
  }>(`/admin/media/${encodeURIComponent(mediaId)}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export async function assignAdminMediaToSlotApi(slotKey: string, mediaIds: string[]) {
  return fetchWithAuth<{
    success: boolean;
    message: string;
    data: ManagedMediaAsset[];
    revision: number;
  }>('/admin/media/assign', {
    method: 'POST',
    body: JSON.stringify({ slotKey, mediaIds }),
  });
}

export async function unassignAdminMediaFromSlotApi(slotKey: string, mediaId: string) {
  return fetchWithAuth<{
    success: boolean;
    message: string;
    data: ManagedMediaAsset;
    revision: number;
  }>('/admin/media/assign', {
    method: 'DELETE',
    body: JSON.stringify({ slotKey, mediaId }),
  });
}

export async function reorderAdminMediaApi(orderedMediaIds: string[], slotKey?: string) {
  return fetchWithAuth<{
    success: boolean;
    message: string;
    revision: number;
  }>('/admin/media/reorder', {
    method: 'PUT',
    body: JSON.stringify({ orderedMediaIds, slotKey }),
  });
}

export async function deleteAdminMediaApi(mediaId: string, force = false) {
  const token = getAuthToken();
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(
    `${API_BASE_URL}/admin/media/${encodeURIComponent(mediaId)}?force=${force ? 'true' : 'false'}`,
    { method: 'DELETE', headers }
  );

  if (res.status === 401) {
    removeAuthToken();
    if (onUnauthorizedCallback) onUnauthorizedCallback();
  }

  const json = await res.json().catch(() => ({}));
  if (res.status === 409 && json.requiresConfirmation) {
    return json as {
      success: false;
      requiresConfirmation: true;
      inUse: true;
      usedInSlots: MediaSlotUsageRef[];
      error: string;
    };
  }
  if (!res.ok) {
    throw new Error(json.error || `Delete failed (HTTP ${res.status})`);
  }
  return json as { success: true; message: string; revision: number };
}

export async function bulkDeleteAdminMediaApi(mediaIds: string[], force = false) {
  const token = getAuthToken();
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE_URL}/admin/media/bulk-delete`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ mediaIds, force }),
  });

  if (res.status === 401) {
    removeAuthToken();
    if (onUnauthorizedCallback) onUnauthorizedCallback();
  }

  const json = await res.json().catch(() => ({}));
  if (res.status === 409 && json.requiresConfirmation) {
    return json as {
      success: false;
      requiresConfirmation: true;
      inUseCount: number;
      inUseItems: { mediaId: string; title: string; usedInSlots: MediaSlotUsageRef[] }[];
      error: string;
    };
  }
  if (!res.ok) {
    throw new Error(json.error || `Bulk delete failed (HTTP ${res.status})`);
  }
  return json as { success: true; deletedCount: number; message: string; revision: number };
}


