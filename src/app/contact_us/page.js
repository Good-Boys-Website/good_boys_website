// The Contact Us page: the banner, the hours and map, and the contact form.
import PhotoBanner from "@/app/_components/PhotoBanner";
import ContactForm from "@/app/_components/forms/ContactForm";
import { contactBanner } from "@/app/_data/photos";

import styles from "@/app/_styling/contact_us.module.css";

// Opening hours, in the order shown.
const HOURS = [
  { day: "Tuesday", time: "8:30 AM - 4:30 PM" },
  { day: "Wednesday", time: "8:30 AM - 4:30 PM" },
  { day: "Thursday", time: "8:30 AM - 4:30 PM" },
  { day: "Friday", time: "8:30 AM - 4:30 PM" },
  { day: "Saturday", time: "8:30 AM - 4:30 PM" },
  { day: "Sunday", time: "Closed" },
  { day: "Monday", time: "Closed" },
];

export const metadata = {
  title: "Contact Us",
  description:
    "Hours, location and how to reach Good Boys Dog Grooming at 1615 W Montrose Ave, Chicago.",
};

export default function ContactUs() {
  return (
    <main className="fade-in">
      <section>
        <PhotoBanner
          image={contactBanner}
          title="We want to meet your pup."
          subtitle="Treat them to a spa day. They're working hard, 9-5."
          dim="strong"
        />
      </section>
      <section>
        <h2 className={styles.headerHours}>Hours & Location</h2>
        <div className={styles.hoursLocationSection}>
          <iframe
            className={styles.map}
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2966.81010869888!2d-87.66988339999999!3d41.96141360000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880fd3deb616229b%3A0x6bdd1adc563f0f8b!2sGood%20Boys%20Dog%20Grooming!5e0!3m2!1sen!2sus!4v1748359123042!5m2!1sen!2sus"
            width="600"
            height="450"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Map showing the location of Good Boys Dog Grooming in Chicago"
          ></iframe>
          <div className={styles.hours}>
            {HOURS.map(({ day, time }) => (
              <div key={day} className={styles.dayTime}>
                <p className={styles.day}>{day}</p>
                <p className={styles.time}>{time}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className={styles.formSection}>
        <h2 className={styles.headerForm}>Send us a message.</h2>
        <p className={styles.subHeaderForm}>
          We&apos;ll try our best to respond within 24 hours.
        </p>
        <ContactForm />
      </section>
    </main>
  );
}
