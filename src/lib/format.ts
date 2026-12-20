export function formatRub(kopecks: number | null): string {
  if (kopecks === null) return '—';
  const rub = kopecks / 100;
  return new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(rub) + ' ₽';
}