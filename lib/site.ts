import { AI } from "@/lib/assistant";
// Single source of truth for business details. Every value here was confirmed by Talentegra.
export const SITE = {
  name: "Talentegra",
  legalName: "Talentegra",
  tagline: "Launch. Explore. Learn.",
  positioning: "Premium Technology Academy",
  description:
    "Talentegra is a premium technology academy in Chennai. Every programme follows four modules, from foundations to a capstone project, across DevOps, cloud, Kubernetes, open-source AI inference, Linux, virtualisation and full-stack development.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.talentegra.com").replace(/\/$/, ""),
  phone: "+91 99011 00221",
  phoneHref: "tel:+919901100221",
  whatsappHref: "https://wa.me/919901100221",
  email: "enquiry@talentegra.com",
  emailHref: "mailto:enquiry@talentegra.com",
  address: {
    street: "23, Cholan Street, Mylarasu Nagar",
    locality: "Chrompet",
    city: "Chennai",
    region: "Tamil Nadu",
    postalCode: "600044",
    country: "IN",
    display: "23, Cholan Street, Mylarasu Nagar, Chrompet, Chennai - 600 044",
  },
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=23%2C+Cholan+Street%2C+Mylarasu+Nagar%2C+Chrompet%2C+Chennai+600044",
  feeRange: "₹75,000 to ₹1,50,000",
  assistantName: `${AI}`,
};

export type NavItem = { href: string; label: string };

export const MAIN_NAV: NavItem[] = [
  { href: "/programmes", label: "Programmes" },
  { href: "/learning-experience", label: "Learning Experience" },
  { href: "/mentors", label: "Mentors" },
  { href: "/career-pathways", label: "Career Pathways" },
  { href: "/corporate-training", label: "Corporate Training" },
  { href: "/insights", label: "Insights" },
];

export const FOOTER_NAV: { title: string; links: NavItem[] }[] = [
  {
    title: "Academy",
    links: [
      { href: "/about", label: "About Us" },
      { href: "/learning-experience", label: "Learning Experience" },
      { href: "/mentors", label: "AI Mentors" },
      { href: "/career-pathways", label: "Career Pathways" },
      { href: "/ai-assistant", label: `${AI} AI Assistant` },
      { href: "/insights", label: "Insights" },
    ],
  },
  {
    title: "Admissions",
    links: [
      { href: "/admissions", label: "Book a Consultation" },
      { href: "/brochure", label: "Request a Brochure" },
      { href: "/corporate-training", label: "Corporate Training" },
      { href: "/faq", label: "FAQ" },
      { href: "/contact", label: "Contact" },
      { href: "/verify", label: "Verify a Certificate" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy-policy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms of Use" },
      { href: "/refund-policy", label: "Refund Policy" },
      { href: "/sitemap.xml", label: "Sitemap" },
    ],
  },
];

export function absoluteUrl(path = "/") {
  return `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`;
}
