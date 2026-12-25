// The Services page: the banner, the booking buttons, the services and dog sizes Good Boys
// offers, what sets it apart, and the promotions (first-time clients, referrals, reviews).
import Image from "next/image";

import BookingButtons from "@/app/_components/BookingButtons";
import PhotoBanner from "@/app/_components/PhotoBanner";
import RevealSection from "@/app/_components/RevealSection";
import { photoSizes, servicesBanner } from "@/app/_data/photos";

import styles from "@/app/_styling/services.module.css";

export const metadata = {
  title: "Grooming Services",
  description:
    "Baths, haircuts, specialty grooming, nail trims, ear cleaning and tooth brushing for dogs of every size at our Chicago salon on W Montrose Ave. Book online.",
};

export default function Services() {
  return (
    <main>
      <section>
        <PhotoBanner
          image={servicesBanner}
          title="Let's get to grooming."
          subtitle="Check our premium dog grooming services."
          dim="light"
          isSubtitleSpaced
        />
        <BookingButtons />
      </section>
      <RevealSection
        className={styles.serviceSection}
        visibleClassName={styles.visible}
      >
        <div>
          <h2 className={styles.sectionHeader}>What Services We Offer</h2>
          <ul className={styles.copy}>
            <li className={styles.serviceItem}>
              <b>Dog Bath:</b>{" "}
              <p className={styles.itemDescription}>
                We start with a nice clean bath using the right high-end
                products to give your pooch a shiny fur coat.
              </p>
            </li>
            <li className={styles.serviceItem}>
              <b>Hair Cut:</b>
              <p className={styles.itemDescription}>
                We offer precision haircuts for your dog and ensure they look
                best in class.
              </p>
            </li>
            <li className={styles.serviceItem}>
              <b>Specialty Grooming:</b>
              <p className={styles.itemDescription}>
                There&apos;s many ways to style a dog and provide unique designs
                and safe fur dyes to your dog&apos;s life; from rainbows to
                tiger print.
              </p>
            </li>
            <li className={styles.serviceItem}>
              <b>Nail Trimming:</b>
              <p className={styles.itemDescription}>
                We all need the occasional mani/pedi; so does your dog. We
                ensure your dog&apos;s nails are trimmed and proper.
              </p>
            </li>
            <li className={styles.serviceItem}>
              <b>Ear Cleaning:</b>
              <p className={styles.itemDescription}>
                Routine ear cleaning is essential for your dog&apos;s health.
                We&apos;ll gently wipe away debris so your canine can hear
                clearly.
              </p>
            </li>
            <li className={styles.serviceItem}>
              <b>Tooth Brushing:</b>
              <p className={styles.itemDescription}>
                We&apos;ll brush your dog&apos;s teeth for polished pearly white
                teeth without the foul breath.
              </p>
            </li>
          </ul>
        </div>
        <div>
          <h2 className={styles.sectionHeader}>What Dogs We Service</h2>
          <p className={styles.copyTag}>
            Good Boys offers premium dog grooming for dogs of any age or breed.
            We price based on your dog&apos;s weight, from small dogs to big
            dogs.
          </p>
          <ul className={styles.copy}>
            <li className={styles.serviceItemDog}>
              <b>Small Dog:</b>
              <p className={styles.itemDescription}>Dogs under 22 pounds.</p>
            </li>
            <li className={styles.serviceItemDog}>
              <b>Medium Dog:</b>
              <p className={styles.itemDescription}>23-40 pounds</p>
            </li>
            <li className={styles.serviceItemDog}>
              <b>Large Dog:</b>
              <p className={styles.itemDescription}>41-75 pounds</p>
            </li>
            <li className={styles.serviceItemDog}>
              <b>Extra-Large Dogs:</b>
              <p className={styles.itemDescription}>75-150+ pounds.</p>
            </li>
          </ul>
        </div>
      </RevealSection>
      <section>
        <h2 className={styles.sectionHeader}>What sets Good Boys apart?</h2>
        <p className={styles.copyTag}>
          At Good Boys, premium dog grooming means personalized care, top-tier
          products, and a calm, one-on-one experience designed around your
          dog&apos;s comfort and well-being. Each groomer work with one dog at a
          time, creating a low-stress environment where pups can relax and enjoy
          the process. Every groom is tailored to your dog&apos;s coat type,
          skin needs, and personality; no rushed appointments, no assembly-line
          grooming. We use high-quality, professional grooming products selected
          to promote healthy skin and a soft, well-maintained coat, along with
          modern tools that allow for safe, precise grooming. Our experienced
          groomers take the time to listen to your preferences and ensure your
          dog leaves looking great and feeling even better. Premium, to us,
          means attention to detail, patience, and genuine care. Every single
          visit.
        </p>
      </section>
      <section>
        <h2 className={styles.sectionHeader}>Promos & Discounts</h2>
        <p className={styles.copyTag}>
          We value our customers and are grateful for your trust. To showcase
          our gratitude, Good Boys offers promotions and discounts for new
          customers, referrals and reviews.
        </p>
        <div className={styles.mainPage}>
          <article>
            <Image
              className={`roundedPhoto ${styles.promoPhoto}`}
              sizes={photoSizes(636)}
              alt="A freshly groomed Yorkshire Terrier in a patterned bandana on the grooming table"
              src="https://res.cloudinary.com/do4shdwcc/image/upload/v1747399674/small_dog_groom_c_crop_ar_1_1_n5br6k.jpg"
              width={3024}
              height={3024}
              loading="lazy"
            />
            <h3 className={styles.mainText}>First Time Clients</h3>
            <p className={styles.subText}>
              We&apos;re glad to meet you! Get a free tooth brush service add-on
              for new clients, no more stinky breath.
            </p>
            <div className={styles.priceSection}>
              <p className={styles.price}>
                <span className={styles.amount}>$8.00</span> FREE
              </p>
            </div>
          </article>
          <div>
            <article>
              <Image
                className={`roundedPhoto ${styles.promoPhoto}`}
                sizes={photoSizes(636)}
                alt="Re-fur your friends: the Good Boys referral program"
                src="https://res.cloudinary.com/do4shdwcc/image/upload/v1747400081/client_referral_program_kfp5pd.jpg"
                width={1074}
                height={522}
                loading="lazy"
              />
              <h3 className={styles.mainText}>Re-furral Program</h3>
              <p className={styles.subText}>
                Tell your friends about us and get a discount through our
                referral program. Word of mouth is one of the best ways to
                support local business, so we want to reward your referral. Just
                make sure they drop your name.
              </p>
              <div className={styles.priceSection}>
                <p className={styles.priceReferral}>
                  $25 off
                  <span className={styles.nextService}> your next service</span>
                </p>
              </div>
            </article>
            <article>
              <Image
                className={`roundedPhoto ${styles.promoPhoto}`}
                sizes={photoSizes(636)}
                alt="A poodle with a black spider-web design dyed into its coat"
                src="https://res.cloudinary.com/do4shdwcc/image/upload/v1747400025/poodle_dog_groom_dye_c_crop_ar_16_9_1_h9jhlz.jpg"
                width={3024}
                height={1701}
                loading="lazy"
              />
              <h3 className={styles.mainText}>Give us a review</h3>
              <p className={styles.subText}>
                If you think we&apos;re neat, let us know! We appreciate your
                business and would love to hear about it on Google or Yelp.
                Reviews help us out immensely, so we want to help you.
              </p>
              <div className={styles.priceSection}>
                <p className={styles.priceReferral}>
                  $10 off
                  <span className={styles.nextService}> your next service</span>
                </p>
              </div>
              <div className={styles.buttonSection}>
                <a
                  href="https://yelp.com/biz/good-boys-dog-grooming-chicago#reviews"
                  target="_blank"
                  rel="noopener"
                >
                  <span className={`gbButton ${styles.servicesButton}`}>
                    Yelp
                  </span>
                </a>
                <a
                  href="https://www.google.com/search?sca_esv=4fa71b8dbfa83ed9&rlz=1C5CHFA_enUS943US943&si=AMgyJEtREmoPL4P1I5IDCfuA8gybfVI2d5Uj7QMwYCZHKDZ-E0_vxXI22xmSkyM9ifaMi4ct_34JuFvg-Xjy1MroYnIAmC0H7TXHavDuqHjtQ_f0tQEzmLrv5_NscvJhdM30ZlvWFoFjM4bMPiCQxKckbQK5_0_C-A%3D%3D&q=Good+Boys+Dog+Grooming+Reviews&sa=X&ved=2ahUKEwjZlr3TgMSNAxVwKlkFHdTkMQwQ0bkNegQIKRAE&biw=1440&bih=703&dpr=2"
                  target="_blank"
                  rel="noopener"
                >
                  <span className={`gbButton ${styles.servicesButton}`}>
                    Google
                  </span>
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
