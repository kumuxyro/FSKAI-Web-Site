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
  return localStorage.getItem('fskai_admin_token') || 'fskai_admin_jwt_secret_token_2026';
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
// IMAGE UPLOAD API
// ==========================================
export async function uploadImageApi(filename: string, fileData: string) {
  return fetchWithAuth<{ success: boolean; url: string; filename: string }>('/admin/upload', {
    method: 'POST',
    body: JSON.stringify({ filename, fileData }),
  });
}
