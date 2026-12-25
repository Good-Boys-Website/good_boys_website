// The Book now and I'm a new client buttons, opening MoeGo's booking and its new-client intake form
// in a new tab: side by side under the hero on desktop, stacked full width on phones.
import { MOEGO_BOOKING_URL, MOEGO_NEW_CLIENT_URL } from "@/app/_data/data";

import styles from "@/app/_styling/booking_buttons.module.css";

export default function BookingButtons() {
  return (
    <div className={styles.bookingSection}>
      <a href={MOEGO_BOOKING_URL} target="_blank" rel="noopener">
        <span className={`gbButton ${styles.bookingButton}`}>Book now</span>
      </a>
      <a href={MOEGO_NEW_CLIENT_URL} target="_blank" rel="noopener">
        <span className={`gbButton ${styles.bookingButton}`}>
          I&apos;m a new client
        </span>
      </a>
    </div>
  );
}
