import {
  isPreviewLikeUrl,
  normalizeAbsoluteUrl,
  normalizeUrl,
  resolveApiBaseUrl,
} from "./lib/url-normalize.mjs";

const withBundleAnalyzer =
  process.env.ANALYZE === "true"
    ? (await import("@next/bundle-analyzer")).default({ enabled: true })
    : (config) => config;

const isProductionDeployment =
  process.env.VERCEL_ENV === "production" ||
  process.env.NEXT_PUBLIC_DEPLOYMENT_ENV === "production" ||
  process.env.DEPLOYMENT_ENV === "production";

function getValidatedSiteUrl() {
  const rawSiteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://ethiooriginstour.com";

  if (isProductionDeployment && !process.env.NEXT_PUBLIC_SITE_URL) {
    throw new Error(
      "NEXT_PUBLIC_SITE_URL is required for production deployments.",
    );
  }

  const siteUrl = normalizeAbsoluteUrl(rawSiteUrl, "NEXT_PUBLIC_SITE_URL", {
    production: isProductionDeployment,
  });

  if (isProductionDeployment && isPreviewLikeUrl(siteUrl)) {
    throw new Error(
      `NEXT_PUBLIC_SITE_URL cannot be a preview or staging URL in production (received ${JSON.stringify(rawSiteUrl)}).`,
    );
  }

  return normalizeUrl(siteUrl.toString());
}

function getValidatedApiBaseUrl() {
  const explicitApiBaseUrl =
    process.env.API_BASE_URL || process.env.NEXT_PUBLIC_API_BASE_URL;

  const apiBaseUrl = resolveApiBaseUrl(
    explicitApiBaseUrl,
    new URL(getValidatedSiteUrl()),
    {
      production: isProductionDeployment,
      warn: (message) => console.warn(`[next.config] ${message}`),
    },
  );

  return normalizeUrl(apiBaseUrl.toString());
}

getValidatedSiteUrl()

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  // Set by scripts/cpanel-deploy.sh: keeps the build inside shared-hosting limits.
  ...(process.env.LOW_MEMORY_BUILD === "1" && {
    experimental: {
      cpus: 1,
      webpackBuildWorker: false,
      webpackMemoryOptimizations: true,
    },
  }),
  poweredByHeader: false,
  images: {
    // Uploaded photos never change under the same address, so a resized copy is kept for a month.
    minimumCacheTTL: 2678400,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/divimnzxa/image/upload/**",
      },
    ],
  },
  async rewrites() {
    const apiBaseUrl = getValidatedApiBaseUrl();

    return [
      {
        source: "/api/:path*",
        destination: `${apiBaseUrl}/api/:path*`,
      },
      {
        source: "/assets/:path*",
        destination: `${apiBaseUrl}/assets/:path*`,
      },
    ];
  },
  async headers() {
    const securityHeaders = [
      {
        key: "X-Content-Type-Options",
        value: "nosniff",
      },
      {
        key: "Referrer-Policy",
        value: "strict-origin-when-cross-origin",
      },
      {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=()",
      },
      {
        key: "X-Frame-Options",
        value: "DENY",
      },
    ];

    if (isProductionDeployment) {
      securityHeaders.push({
        key: "Strict-Transport-Security",
        value: "max-age=31536000; includeSubDomains; preload",
      });
    }

    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        // Public pages: browsers check for a new version on every visit. The
        // default lets them show the previous deploy once before updating.
        source: "/((?!_next/|api/|assets/|admin|login|.*\\..*).*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=0, must-revalidate",
          },
        ],
      },
      {
        // Homepage photos: give a changed photo a new file name.
        source: "/images/home/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // Old addresses of tours that the admin now names differently.
      {
        source: "/tours/10-day-omo-valley-bale-mountains-cultural-adventure",
        destination: "/tours/10-day-omo-valley-and-bale-mountains-cultural-adventure",
        permanent: true,
      },
      {
        source: "/tours/3-day-lalibela-genna-festival-tour",
        destination: "/tours/3-day-lalibela-christmas-genna-festival-tour",
        permanent: true,
      },
      {
        source: "/tours/6-day-ethiopia-holiday-package",
        destination: "/tours/6-day-ethiopia-holiday-package-tour",
        permanent: true,
      },
      {
        source: "/tours/1-day-debre-libanos-portuguese-bridge-tour",
        destination: "/tours/1-day-debre-libanos-monastery-and-portuguese-bridge-excursion",
        permanent: true,
      },
      {
        source: "/tours/14-day-ethiopia-historic-route-danakil-depression",
        destination: "/tours/14-day-ethiopia-historic-route-and-danakil-depression-tour",
        permanent: true,
      },
      {
        source: "/destination.php",
        destination: "/destinations",
        permanent: true,
      },
      {
        source: "/tour.php",
        destination: "/tours",
        permanent: true,
      },
      {
        source: "/contact.php",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/tours/13-days-southern-ethiopia-cultural-nature-adventure",
        destination:
          "/tours/10-day-omo-valley-and-bale-mountains-cultural-adventure",
        permanent: true,
      },
      {
        source: "/tours/8-days-historic-northern-route",
        destination: "/tours/5-day-ethiopia-historic-route-tour",
        permanent: true,
      },
      {
        source: "/tours/5-days-danakil-depression-expedition",
        destination: "/tours/4-day-danakil-depression-erta-ale-tour",
        permanent: true,
      },
      {
        source: "/tours/3-days-addis-ababa-cultural-city-break",
        destination: "/tours/addis-ababa-full-day-city-tour",
        permanent: true,
      },
      {
        source: "/tours/10-days-omo-valley-photography-expedition",
        destination: "/tours/8-day-omo-valley-cultural-discovery-tour",
        permanent: true,
      },
      {
        source: "/tours/12-days-ethiopia-grand-circuit",
        destination: "/tours/20-day-ethiopia-historical-cultural-adventure",
        permanent: true,
      },
    ];
  },
};

export default withBundleAnalyzer(nextConfig);
