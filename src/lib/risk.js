import { parseBP, toNumberOrNull } from './parsers.js';

export function bpRisk(bp) {
  const parsed = parseBP(bp);
  if (!parsed) return 0;
  const { systolic, diastolic } = parsed;
  if (systolic >= 140 || diastolic >= 90) return 4;
  if (systolic >= 130 || diastolic >= 80) return 3;
  if (systolic >= 120 && diastolic < 80) return 2;
  return 1;
}

export function tempRisk(temp) {
  const t = toNumberOrNull(temp);
  if (t === null) return 0;
  if (t >= 101.0) return 2;
  if (t >= 99.6) return 1;
  return 0;
}

export function ageRisk(age) {
  const a = toNumberOrNull(age);
  if (a === null) return 0;
  if (a > 65) return 2;
  return 1;
}

export function totalRisk(patient) {
  return bpRisk(patient.blood_pressure) + tempRisk(patient.temperature) + ageRisk(patient.age);
}

export function isHighRisk(patient) {
  const br = bpRisk(patient.blood_pressure);
  const tr = tempRisk(patient.temperature);
  const ar = ageRisk(patient.age);
  const score = br + tr + ar;
  return score >= 4 && ar > 0 && (br === 4 || (br === 3 && tr === 2) || (br === 2 && tr === 2));
}
