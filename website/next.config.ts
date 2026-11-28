import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: "/en",
        destination: "/",
        permanent: true,
      },
      {
        source: "/en/:path*",
        destination: "/:path*",
        permanent: true,
      },
      {
        source: "/product",
        destination: "/breakdown",
        permanent: true,
      },
      {
        source: "/security",
        destination: "/breakdown#controls",
        permanent: true,
      },
    ];
  },
  async headers() {
    const localizedLlmsLinkHeaders = [
      "es",
      "pt",
      "fr",
      "de",
      "it",
      "nl",
      "fi",
      "sv",
      "ga",
      "cs",
      "pl",
      "ru",
    ].map((lang) => ({
      source: `/${lang}/:path*`,
      headers: [
        {
          key: "Link",
          value: `<https://www.bitcoinquay.com/${lang}/llms.txt>; rel="describedby"; type="text/plain"`,
        },
      ],
    }));

    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
      {
        source: "/",
        headers: [
          {
            key: "Link",
            value:
              '<https://www.bitcoinquay.com/llms.txt>; rel="describedby"; type="text/plain"',
          },
        ],
      },
      ...localizedLlmsLinkHeaders,
    ];
  },
};

export default nextConfig;