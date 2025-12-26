import { BASE_URL, HEADERS } from '../config.js';

export async function submitAssessment(results) {
  const res = await fetch(`${BASE_URL}/submit-assessment`, {
    method: 'POST',
    headers: HEADERS,
    body: JSON.stringify(results)
  });
  return res.json();
}
