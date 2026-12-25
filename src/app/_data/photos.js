// The site's own photos that come in pairs (not CMS content), all in Good Boys' Cloudinary
// account: the navbar logo (a light and a dark source, ResponsiveThemeImage) and the photos with
// a desktop and a phone source (ResponsiveImage). An entry's alt describes both of its sources.

// Where the phone photos take over: the site's 1300px breakpoint, passed to ResponsiveImage.
export const MOBILE_QUERY = "(max-width: 1300px)";

// How wide each photo is shown (its `sizes`), so the browser fetches a file that width: a photo
// in the page's content column (inside the 4rem margins, at most 1600px), a banner spanning the
// window, and every phone photo inside the 1rem margins.
const COLUMN_SIZES = "min(calc(100vw - 8rem), 1600px)";
const FULL_WIDTH_SIZES = "100vw";
export const PHONE_SIZES = "calc(100vw - 2rem)";

// `sizes` for a single image shown `desktopWidth` px wide on desktop and across the page margins
// on phones, so a phone never downloads the desktop file (or a 3840px one).
export function photoSizes(desktopWidth) {
  return `${MOBILE_QUERY} ${PHONE_SIZES}, ${desktopWidth}px`;
}

// The navbar logo. The file is square with space around the artwork; the navbar crops it.
export const logo = {
  alt: "Good Boys Premium Dog Grooming",
  srcLight:
    "https://res.cloudinary.com/do4shdwcc/image/upload/v1743860689/Logo_Extraction_4_kfuxzj.png",
  srcDark:
    "https://res.cloudinary.com/do4shdwcc/image/upload/v1746153393/GB_Logo_-_Dark_Mode_3_uhzref.png",
  width: 1563,
  height: 1563,
};

// The home page's hero.
export const heroPhoto = {
  alt: "A freshly groomed dog at Good Boys Dog Grooming",
  desktop: {
    src: "https://res.cloudinary.com/do4shdwcc/image/upload/v1744333722/resized_b08phu.jpg",
    width: 2972,
    height: 1699,
    sizes: COLUMN_SIZES,
  },
  mobile: {
    src: "https://res.cloudinary.com/do4shdwcc/image/upload/v1748634985/IMG_0713_gtz66d.jpg",
    width: 3024,
    height: 4032,
    sizes: PHONE_SIZES,
  },
};

// The FAQ page's photo, under its title.
export const faqPhoto = {
  alt: "A freshly groomed dog at the Good Boys salon",
  desktop: {
    src: "https://res.cloudinary.com/do4shdwcc/image/upload/v1747398365/poodle_dog_groom_dye_c_crop_ar_16_9_mg9mss.jpg",
    width: 3024,
    height: 1701,
    sizes: COLUMN_SIZES,
  },
  mobile: {
    src: "https://res.cloudinary.com/do4shdwcc/image/upload/v1748573185/IMG_8215_puazk7.jpg",
    width: 2988,
    height: 3388,
    sizes: PHONE_SIZES,
  },
};

// The Services banner (PhotoBanner).
export const servicesBanner = {
  alt: "A dog's fur dyed in rainbow stripes",
  desktop: {
    src: "https://res.cloudinary.com/do4shdwcc/image/upload/v1747399499/specialty_dog_dye_poodle_groom_c_crop_ar_16_9_ydb3eg.jpg",
    width: 2356,
    height: 1325,
    sizes: FULL_WIDTH_SIZES,
  },
  mobile: {
    src: "https://res.cloudinary.com/do4shdwcc/image/upload/v1748572953/IMG_4624_fmukgy.jpg",
    width: 3024,
    height: 4032,
    sizes: PHONE_SIZES,
  },
};

// The Contact Us banner (PhotoBanner).
export const contactBanner = {
  alt: "A freshly groomed Bedlington Terrier looking up at the camera",
  desktop: {
    src: "https://res.cloudinary.com/do4shdwcc/image/upload/v1747399420/small_dog_groom_terrier_c_crop_ar_4_3_ghsxip_c_crop_ar_16_9_ascpma.jpg",
    width: 3004,
    height: 1690,
    sizes: FULL_WIDTH_SIZES,
  },
  mobile: {
    src: "https://res.cloudinary.com/do4shdwcc/image/upload/v1748573016/IMG_5031_ggwzn8.jpg",
    width: 3024,
    height: 4032,
    sizes: PHONE_SIZES,
  },
};
