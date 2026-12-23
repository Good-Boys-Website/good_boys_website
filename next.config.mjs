// Next.js config. next/image may load remote images only from this website's own Cloudinary
// images and its CMS upload folders (docs/cms/client-website.md → Images), never from all of
// res.cloudinary.com.

// FILL: this website's CMS media folder (docs/site.md), given by the CMS. Until it is filled, the
// two CMS entries below match nothing, which is safe: no CMS images are shown yet.
const MEDIA_FOLDER = "media_folder";
// The site's own images live in Good Boys' own Cloudinary account, not in 3DWD's.
const STATIC_CLOUDINARY_ACCOUNT = "do4shdwcc";

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      // Uploads from the CMS: production, then local testing.
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: `/dzpne110u/image/upload/*/3dwd/${MEDIA_FOLDER}/**`,
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: `/dzpne110u/image/upload/*/3dwd-dev/${MEDIA_FOLDER}/**`,
      },
      // This website's own static images.
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: `/${STATIC_CLOUDINARY_ACCOUNT}/image/upload/**`,
      },
    ],
  },
};

export default nextConfig;
