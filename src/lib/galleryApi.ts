export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  type: 'image' | 'video';
  mimeType: string;
  size: number;
  url: string;
  createdAt: string;
}

const API_BASE = import.meta.env.VITE_API_URL || '';
const TOKEN_KEY = 'pandari_admin_token';

export function mediaUrl(item: GalleryItem) {
  return `${API_BASE}${item.url}`;
}

export function getToken() {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setToken(token: string | null) {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    /* ignore */
  }
}

async function request<T>(path: string, init: RequestInit = {}, auth = false): Promise<T> {
  const headers = new Headers(init.headers);
  if (auth) {
    const token = getToken();
    if (token) headers.set('Authorization', `Bearer ${token}`);
  }
  const res = await fetch(`${API_BASE}${path}`, { ...init, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || `Request failed (${res.status})`) as Error & { status?: number };
    err.status = res.status;
    throw err;
  }
  return data as T;
}

export const galleryApi = {
  list: () => request<GalleryItem[]>('/api/gallery'),

  login: (password: string) =>
    request<{ token: string }>('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    }),

  verify: () => request<{ ok: boolean }>('/api/admin/verify', {}, true),

  update: (id: string, body: { title?: string; category?: string }) =>
    request<GalleryItem>(
      `/api/admin/gallery/${id}`,
      { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) },
      true,
    ),

  remove: (id: string) => request<{ ok: boolean }>(`/api/admin/gallery/${id}`, { method: 'DELETE' }, true),

  // XHR so we can show upload progress
  upload: (files: File[], title: string, category: string, onProgress: (pct: number) => void) =>
    new Promise<GalleryItem[]>((resolve, reject) => {
      const form = new FormData();
      files.forEach((f) => form.append('files', f));
      form.append('title', title);
      form.append('category', category);
      const xhr = new XMLHttpRequest();
      xhr.open('POST', `${API_BASE}/api/admin/gallery`);
      const token = getToken();
      if (token) xhr.setRequestHeader('Authorization', `Bearer ${token}`);
      xhr.upload.onprogress = (e) => {
        if (e.lengthComputable) onProgress(Math.round((e.loaded / e.total) * 100));
      };
      xhr.onload = () => {
        let data: { error?: string } | GalleryItem[] = {};
        try {
          data = JSON.parse(xhr.responseText);
        } catch {
          /* ignore */
        }
        if (xhr.status >= 200 && xhr.status < 300) resolve(data as GalleryItem[]);
        else {
          const err = new Error((data as { error?: string }).error || `Upload failed (${xhr.status})`) as Error & {
            status?: number;
          };
          err.status = xhr.status;
          reject(err);
        }
      };
      xhr.onerror = () => reject(new Error('Network error during upload'));
      xhr.send(form);
    }),
};
