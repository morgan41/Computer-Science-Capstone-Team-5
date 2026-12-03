export function validateScenario(staff, hours) {
  if (String(staff).trim() === '' || !Number.isInteger(Number(staff)) || Number(staff) < 0 || Number(staff) > 1000) throw new Error('Enter a whole number of staff from 0 to 1000.');
  if (String(hours).trim() === '' || !Number.isFinite(Number(hours)) || Number(hours) <= 0 || Number(hours) > 24) throw new Error('Enter hours greater than zero and at most 24.');
  return {department: 'General Care', available_staff: Number(staff), hours_per_staff: Number(hours)};
}
export function summarize(data) {
  if (!Array.isArray(data?.forecast) || data.forecast.length !== 7 || typeof data.disclaimer !== 'string' || typeof data.method !== 'string') throw new Error('Unexpected forecast response.');
  for (const r of data.forecast) {
    if (!r || typeof r.date !== 'string' || !['Low','Moderate','High'].includes(r.risk) || !['patients','required_hours','capacity_hours'].every(k => Number.isFinite(r[k]) && r[k]>=0) || !(r.utilization_pct === null || (Number.isFinite(r.utilization_pct) && r.utilization_pct >= 0))) throw new Error('Unexpected forecast row.');
  }
  return {high: data.forecast.filter(r=>r.risk==='High').length, required: data.forecast.reduce((n,r)=>n+r.required_hours,0), capacity: data.forecast.reduce((n,r)=>n+r.capacity_hours,0)};
}
