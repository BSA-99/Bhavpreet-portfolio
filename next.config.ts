import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Pins Turbopack's root to this repo. Without it, Turbopack walks up
     and finds an unrelated package-lock.json in the home directory and
     warns that it might be a monorepo root — harmless, but noisy on
     every dev/build run. */
  turbopack: {
    root: __dirname,
  },

  async redirects() {
    return [
      { source: "/work/it-ops-transformation-student", destination: "/#work", permanent: true },
      { source: "/resume.pdf", destination: "/Bhavpreet_Singh_Arneja_Resume.pdf", permanent: false },
    ];
  },
};

export default nextConfig;
