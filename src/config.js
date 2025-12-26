export const BASE_URL = 'https://assessment.ksensetech.com/api';
export const API_KEY = process.env.ASSESSMENT_API_KEY || 'ak_a413491b30de2b26d591880f3f659e0c5933115d2f35819e';
export const HEADERS = { 'x-api-key': API_KEY, 'Content-Type': 'application/json' };
export const PAGE_LIMIT = 20;
