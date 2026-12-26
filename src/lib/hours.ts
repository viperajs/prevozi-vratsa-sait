import type { Day } from '../data/site.ts';

const EN_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export const clock = (hour: number): string => `${String(hour).padStart(2, '0')}:00`;

/** Ден от седмицата (0 = понеделник) и час във Враца, независимо от часовника на посетителя. */
export function sofiaNow(date: Date): { day: number; hour: number } {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Sofia', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(date)
      .map((p) => [p.type, p.value]),
  );
  return { day: EN_DAYS.indexOf(parts['weekday'] ?? ''), hour: Number(parts['hour']) + Number(parts['minute']) / 60 };
}

const ON_DAY = ['в понеделник', 'във вторник', 'в сряда', 'в четвъртък', 'в петък', 'в събота', 'в неделя'];

export function statusText(week: readonly Day[], day: number, hour: number): string {
  const today = week[day]?.hours;
  if (today && hour < today[0]) return `По график днес: от ${clock(today[0])}`;
  if (today && hour < today[1]) return `По график днес: до ${clock(today[1])}`;
  for (let step = 1; step <= week.length; step++) {
    const next = (day + step) % week.length;
    const hours = week[next]?.hours;
    if (hours) return `Отваряме ${step === 1 ? 'утре' : ON_DAY[next]} в ${clock(hours[0])}`;
  }
  return '';
}
