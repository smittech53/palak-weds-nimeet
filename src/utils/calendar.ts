import { WEDDING_CONFIG } from '../config/weddingConfig';

function toIcsUtc(dateStr: string): string {
  const dt = new Date(dateStr);
  return dt.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
}

export function downloadWeddingCalendarIcs(): void {
  const { couple, dates, venue } = WEDDING_CONFIG;
  const uid = `palak-nimeet-${Date.now()}@royal-wedding-invite`;
  const dtStamp = toIcsUtc(new Date().toISOString());
  const dtStart = toIcsUtc(dates.isoStart);
  const dtEnd = toIcsUtc(dates.isoEnd);

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Palak & Nimeet Wedding//Invite//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:Wedding of ${couple.combined}`,
    `LOCATION:${venue.shortLocation}`,
    `DESCRIPTION:Together with our families, we invite you to celebrate the wedding of ${couple.combined} on ${dates.displayLong}. Mehndi (27 Jan, 5:00 PM), Carnival (28 Jan, 9:00 AM) & Galaxy Night (28 Jan, 6:30 PM) at Seasons Hotel, Rajkot. Mandap Muhrat (29 Jan, 8:30 AM) & Wedding - Baraat Agman (6:00 PM) & Hastmelap (9:45 PM) at Rajking Party Lawns, Rajkot.`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Palak-weds-Nimeet-Rajkot.ics';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
