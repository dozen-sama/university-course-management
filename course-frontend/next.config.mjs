/** @type {import('next').NextConfig} */
const nextConfig = {
  // create-next-app нь Next 16-д "cacheComponents"-ийг анхнаасаа асаадаг.
  // Энэ горимд лабын шаарддаг `export const dynamic = "force-dynamic"`, `revalidate` ажиллахгүй
  // тул унтраасан (хуучин буюу "Previous Model" кэшлэлтийн загвар).
};

export default nextConfig;
