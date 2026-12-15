/** @type {import('next').NextConfig} */

// Old PHP pages from the legacy site, permanently redirected so search rankings and bookmarks carry over.
const legacy = [
  ["/index.php", "/"],
  ["/about-us.php", "/about"],
  ["/contact.php", "/contact"],
  ["/contact/contact.php", "/contact"],
  ["/aws-certification-training.php", "/programmes/aws-cloud-architecture"],
  ["/azure-training.php", "/programmes/azure-cloud-engineering"],
  ["/devops-training.php", "/programmes/devops-engineering"],
  ["/kubernetes-training.php", "/programmes/kubernetes-platform-engineering"],
  ["/blockchain-training.php", "/programmes"],
  ["/classroom-training.php", "/learning-experience"],
  ["/online-training.php", "/learning-experience"],
  ["/corporate-training.php", "/corporate-training"],
  ["/privacy.php", "/privacy-policy"],
  ["/refund.php", "/refund-policy"],
  ["/terms.php", "/terms"],
  ["/terms-conditions.php", "/terms"],
  ["/phpinfo.php", "/"],
  ["/meera", "/ai-assistant"],
];

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), geolocation=(), microphone=(self)" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig = {
  poweredByHeader: false,
  async redirects() {
    return legacy.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  async headers() {
    return [
      { source: "/(.*)", headers: securityHeaders },
      { source: "/admin/(.*)", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
    ];
  },
};
export default nextConfig;
