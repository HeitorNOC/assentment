import { parseBP, toNumberOrNull } from '../lib/parsers.js';
import { totalRisk, isHighRisk } from '../lib/risk.js';

export async function runAssessment(fetchPatientsFn) {
  const patients = await fetchPatientsFn();
  const highRisk = new Set();
  const fever = new Set();
  const dataIssues = new Set();
  for (const p of patients) {
    const id = typeof p.patient_id === 'string' ? p.patient_id.trim() : String(p.patient_id ?? '').trim();
    const hasId = id.length > 0;
    const bpParsed = parseBP(p.blood_pressure);
    const tempNum = toNumberOrNull(p.temperature);
    const ageNum = toNumberOrNull(p.age);
    const bpInvalid = !bpParsed;
    const tempInvalid = tempNum === null;
    const ageInvalid = ageNum === null;
    if (bpInvalid || tempInvalid || ageInvalid) {
      if (hasId) dataIssues.add(id);
    }
    if (!tempInvalid && tempNum >= 99.6) {
      if (hasId) fever.add(id);
    }
    if (isHighRisk(p)) {
      if (hasId) highRisk.add(id);
    }
  }
  return {
    high_risk_patients: [...highRisk],
    fever_patients: [...fever],
    data_quality_issues: [...dataIssues]
  };
}
