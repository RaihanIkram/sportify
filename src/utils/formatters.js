/**
 * Utilitas pemformatan mata uang, tanggal, dan waktu lokal Indonesia (Asia/Pontianak).
 */

export function formatRupiah(amount) {
  const num = Number(amount) || 0;
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(num);
}

export function formatTanggalIndonesia(dateInput, options = {}) {
  if (!dateInput) return '-';
  const date = typeof dateInput === 'string' && dateInput.length === 10
    ? new Date(`${dateInput}T00:00:00+07:00`)
    : new Date(dateInput);

  if (Number.isNaN(date.getTime())) return String(dateInput);

  return new Intl.DateTimeFormat('id-ID', {
    timeZone: 'Asia/Pontianak',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    ...options,
  }).format(date);
}

export function formatTanggalPendek(dateInput) {
  return formatTanggalIndonesia(dateInput, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatHariTanggal(dateInput) {
  return formatTanggalIndonesia(dateInput, {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function getTodayISO() {
  const now = new Date();
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Pontianak',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  return formatter.format(now);
}

export function addDaysISO(baseIso, offsetDays) {
  const base = new Date(`${baseIso}T00:00:00+07:00`);
  base.setDate(base.getDate() + offsetDays);
  const y = base.getFullYear();
  const m = String(base.getMonth() + 1).padStart(2, '0');
  const d = String(base.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getStartOfWeekISO(baseIso = getTodayISO()) {
  const date = new Date(`${baseIso}T00:00:00+07:00`);
  const day = date.getDay(); // 0 = Sun, 1 = Mon ...
  const diffToMonday = day === 0 ? -6 : 1 - day;
  return addDaysISO(baseIso, diffToMonday);
}
