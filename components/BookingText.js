import { SITE } from '@/data/siteData';
import { BOOKING_TEXT } from '@/data/serviceTexts';

/* Locked booking sentence; the phone number never breaks across two lines */
export default function BookingText() {
  const [before, after] = BOOKING_TEXT.split(SITE.phone);
  return (
    <p>
      {before}
      <span style={{ whiteSpace: 'nowrap' }}>{SITE.phone}</span>
      {after}
    </p>
  );
}
