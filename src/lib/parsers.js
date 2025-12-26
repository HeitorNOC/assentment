export function parseBP(bp) {
  if (bp === null || bp === undefined || typeof bp !== 'string') return null;
  const parts = bp.split('/');
  if (parts.length !== 2) return null;
  const sysRaw = parts[0]?.trim();
  const diaRaw = parts[1]?.trim();
  if (!sysRaw || !diaRaw) return null;
  const systolic = Number(sysRaw);
  const diastolic = Number(diaRaw);
  if (!Number.isFinite(systolic) || !Number.isFinite(diastolic)) return null;
  return { systolic, diastolic };
}

export function toNumberOrNull(v) {
  if (v === null || v === undefined) return null;
  if (typeof v === 'string' && v.trim() === '') return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}
