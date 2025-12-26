import { BASE_URL, PAGE_LIMIT } from '../config.js';
import { MAX_PAGE_SAFE_STEPS } from '../lib/constants.js';
import { fetchWithRetry } from '../lib/http.js';

export async function fetchAllPatients() {
  let page = 1;
  const byId = new Map();
  let totalPages = null;
  let safetyCap = 0;
  while (true) {
    const res = await fetchWithRetry(`${BASE_URL}/patients?page=${page}&limit=${PAGE_LIMIT}`);
    const list = Array.isArray(res?.data)
      ? res.data
      : Array.isArray(res?.patients)
      ? res.patients
      : [];
    for (const p of list) {
      if (p && p.patient_id && !byId.has(p.patient_id)) byId.set(p.patient_id, p);
    }
    if (res?.pagination?.totalPages && Number.isFinite(res.pagination.totalPages)) {
      totalPages = res.pagination.totalPages;
    }
    const hasNext = res?.pagination?.hasNext;
    if (totalPages && page >= totalPages) break;
    if (hasNext === true) {
      page += 1;
      safetyCap += 1;
      if (safetyCap > MAX_PAGE_SAFE_STEPS) break;
      continue;
    }
    if (hasNext === false) break;
    if (!res?.pagination) {
      if (!list || list.length === 0) break;
      page += 1;
      safetyCap += 1;
      if (safetyCap > MAX_PAGE_SAFE_STEPS) break;
      continue;
    }
    break;
  }
  return Array.from(byId.values());
}
