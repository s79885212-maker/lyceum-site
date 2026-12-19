// Admin panel orqali yuklangan suratlar — faqat oʻz omborimizdan (Vercel Blob)
const blobStore = process.env.BLOB_STORE_ID?.replace(/^store_/, "").toLowerCase();

/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: blobStore ? [{ protocol: "https", hostname: `${blobStore}.public.blob.vercel-storage.com` }] : [],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
