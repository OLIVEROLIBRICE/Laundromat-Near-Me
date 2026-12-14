import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
initOpenNextCloudflareForDev();
/** @type {import("next").NextConfig} */
const nextConfig={images:{unoptimized:true},poweredByHeader:false,skipTrailingSlashRedirect:true};
export default nextConfig;
