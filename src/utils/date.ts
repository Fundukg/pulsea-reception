function pad(value: number): string {
  return String(value).padStart(2, "0");
}
export function formatIsDate(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)} -${pad(date.getDate())}`;
}

export function getTodayIso(): string {
  return formatIsDate(new Date());
}

export function addDaysIso(dateIso: string, days: number): string {
  const [year, month, day] = dateIso.split("-").map(Number);
  const date = new Date(year, month - 1, day + days);
  return formatIsDate(date);
}

export function formatDateRu(isoDate: string): string {
  const [year, month, day] = isoDate.split("-");
  if (!year || !month || !day) return isoDate;
  return `${day}.${month}.${year}`;
}

export function formatPrice(amount: number): string {
  return `${amount.toLocaleString("ru-RU")} ₽`;
}
