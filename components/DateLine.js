const FORMAT = new Intl.DateTimeFormat('de-CH', { dateStyle: 'long', timeZone: 'UTC' });

/* date: 'YYYY-MM-DD'. Shows nothing without a date. */
export default function DateLine({ date }) {
  return date ? <time className="guideDate" dateTime={date}>{FORMAT.format(new Date(date))}</time> : null;
}
