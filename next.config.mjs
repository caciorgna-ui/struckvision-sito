/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  // pannello Sanity: tutte le sotto-pagine di /admin aprono lo stesso pannello
  async rewrites() { return [{ source: "/admin/:path+", destination: "/admin" }]; },
};
export default nextConfig;
