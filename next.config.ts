import dns from 'dns'
import type { NextConfig } from "next";
dns.setDefaultResultOrder("ipv4first");


const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
