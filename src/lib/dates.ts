// Días de calendario (AAAA-MM-DD): se leen y se formatean en UTC para que
// nunca cambien de día por la zona horaria de quien mira.
const DAY_MONTH = new Intl.DateTimeFormat('es-MX', {
  day: 'numeric',
  month: 'short',
  timeZone: 'UTC',
});

function calendarDay(day: string): Date {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(day);
  if (!match) throw new Error(`«${day}» no es un día AAAA-MM-DD`);
  return new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
}

/** «14–20 de dic» o «30 de nov – 6 de dic». */
export function formatDayRange(from: string, to: string): string {
  return DAY_MONTH.formatRange(calendarDay(from), calendarDay(to));
}
