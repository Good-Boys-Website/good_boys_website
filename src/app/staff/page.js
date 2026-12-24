// The Staff page: a card per staff member from _data, photo and text alternating sides on desktop.
import Image from "next/image";

import { staff } from "@/app/_data/data";

import styles from "@/app/_styling/staff.module.css";

function StaffCard({ name, position, photo }) {
  return (
    <li data-scroll-section className={styles.staffCard}>
      <Image
        className={styles.staffPhoto}
        src={photo}
        alt="Photo of a Good Boys Dog Grooming staff member"
        width={2082}
        height={2777}
        priority
      />
      <div className={styles.info}>
        <p className={styles.name}>{name}</p>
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
    <main className={`${styles.page} fade-in`}>
      <article>
        <h1 className={styles.header}>Meet our staff</h1>
        <p className={styles.subheader}>Get to know the Good Boys crew.</p>
        <ul className={styles.staffSection}>
          {staff.map((member) => (
            <StaffCard
              key={member.id}
              photo={member.photo}
              name={member.name}
              position={member.position}
            />
          ))}
        </ul>
      </article>
    </main>
  );
}
