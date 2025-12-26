import { HEADERS } from '../config.js';
import { sleep } from './sleep.js';

export async function fetchWithRetry(url, retries = 5, backoffMs = 500) {
  try {
    const res = await fetch(url, { headers: HEADERS });
    if (res.status === 429 || res.status === 500 || res.status === 503) {
      if (retries <= 0) throw new Error(`HTTP ${res.status}`);
      await sleep(backoffMs);
      return fetchWithRetry(url, retries - 1, Math.min(Math.ceil(backoffMs * 1.5), 3000));
    }
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  } catch (err) {
    if (retries <= 0) throw err;
    await sleep(backoffMs);
    return fetchWithRetry(url, retries - 1, Math.min(Math.ceil(backoffMs * 1.5), 3000));
  }
}
