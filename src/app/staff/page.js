// The Staff page: a card per staff member from _data, photo and text alternating sides on desktop.
import Image from "next/image";

import { staff } from "@/app/_data/data";
import { photoSizes } from "@/app/_data/photos";

import styles from "@/app/_styling/staff.module.css";

// isFirst: the first card's photo is the top of the page, so it loads first (priority); the rest
// load as they come into view.
function StaffCard({ name, position, photo, isFirst }) {
  return (
    <li className={styles.staffCard}>
      <Image
        className={styles.staffPhoto}
        src={photo}
        alt={`Photo of ${name}`}
        width={2082}
        height={2777}
        sizes={photoSizes(580)}
        priority={isFirst}
      />
      <div className={styles.info}>
        <h2 className={styles.name}>{name}</h2>
        <p className={styles.position}>{position}</p>
      </div>
    </li>
  );
}

export const metadata = {
  title: "Our Staff",
  description:
    "Get to know the Good Boys crew, the groomers caring for your dog at our Chicago salon.",
};

export default function Staff() {
  return (
    <main>
      <section>
        <h1 className={styles.header}>Meet our staff</h1>
        <p className={styles.subheader}>Get to know the Good Boys crew.</p>
        <ul className={styles.staffSection}>
          {staff.map((member, index) => (
            <StaffCard
              key={member.id}
              isFirst={index === 0}
              photo={member.photo}
              name={member.name}
              position={member.position}
            />
          ))}
        </ul>
      </section>
    </main>
  );
}
