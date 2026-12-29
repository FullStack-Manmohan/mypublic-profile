/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  async redirects() {
    return [
      {
        source: "/resume",
        destination: "/Manmohan-Yadav-Resume.pdf",
        permanent: false,
      },
      {
        source: "/resume.pdf",
        destination: "/Manmohan-Yadav-Resume.pdf",
        permanent: false,
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/favicon.ico", destination: "/favicon.png" },
      ],
    };
  },
  webpack: (config, { dev }) => {
    if (dev) {
      config.cache = { type: "memory" };
    }
    return config;
  },
};

export default nextConfig;
