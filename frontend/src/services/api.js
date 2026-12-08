const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const ADMIN_TOKEN_KEY = 'jayavel_admin_token';

export function getStoredAdminToken() {
  return sessionStorage.getItem(ADMIN_TOKEN_KEY) || '';
}

export function setStoredAdminToken(token) {
  if (token) sessionStorage.setItem(ADMIN_TOKEN_KEY, token);
  else sessionStorage.removeItem(ADMIN_TOKEN_KEY);
}

async function apiRequest(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    }
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export function submitBookingToBackend(payload) {
  return apiRequest('/bookings', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export function fetchSiteConfig() {
  return apiRequest('/site-config');
}

export function saveSiteConfigAdmin(payload) {
  const token = getStoredAdminToken();
  return apiRequest('/admin/site-config', {
    method: 'PUT',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload)
  });
}

export function uploadMediaAdmin(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const token = getStoredAdminToken();
        const res = await apiRequest('/admin/upload-media', {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
          body: JSON.stringify({ fileName: file.name, dataUrl: reader.result })
        });
        resolve(res.url);
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = () => reject(new Error('Could not read selected file.'));
    reader.readAsDataURL(file);
  });
}

export function fetchPublicAvailability() {
  return apiRequest('/availability');
}

export function fetchReviews() {
  return apiRequest('/reviews');
}

export function submitReview(payload) {
  return apiRequest('/reviews', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export function deleteReviewAdmin(id) {
  const token = getStoredAdminToken();
  return apiRequest(`/admin/reviews/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` }
  });
}

export async function loginAdmin(password) {
  const data = await apiRequest('/admin/login', {
    method: 'POST',
    body: JSON.stringify({ password })
  });
  setStoredAdminToken(data.token);
  return data;
}

export function fetchAdminOverview(filters = {}) {
  const token = getStoredAdminToken();
  const params = new URLSearchParams();
  if (filters.month) params.set('month', filters.month);
  if (filters.status) params.set('status', filters.status);
  if (filters.serviceMode) params.set('serviceMode', filters.serviceMode);
  if (filters.search) params.set('search', filters.search);

  return apiRequest(`/admin/overview?${params.toString()}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
}

export function updateBookingAdmin(id, patch) {
  const token = getStoredAdminToken();
  return apiRequest(`/admin/bookings/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(patch)
  });
}

export function deleteBookingAdmin(id) {
  const token = getStoredAdminToken();
  return apiRequest(`/admin/bookings/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` }
  });
}

export function toggleBlockedDateAdmin(payload) {
  const token = getStoredAdminToken();
  return apiRequest('/admin/blocked-dates', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload)
  });
}

export async function downloadAdminPdfReport(filters = {}) {
  const token = getStoredAdminToken();
  const params = new URLSearchParams();
  if (filters.month) params.set('month', filters.month);
  if (filters.status) params.set('status', filters.status);
  if (filters.serviceMode) params.set('serviceMode', filters.serviceMode);

  const res = await fetch(`${API_BASE}/admin/reports/pdf?${params.toString()}`, {
    headers: { Authorization: `Bearer ${token}` }
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Failed to generate PDF report');
  }

  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `jayavel-orders-report-${filters.month || 'overall'}.pdf`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
