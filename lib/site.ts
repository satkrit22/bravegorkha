export const site = {
  name: "Brave Gorkha Manpower Services Pvt. Ltd.",
  shortName: "Brave Gorkha",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.example.com",
  tagline: "Your Recruitment Partner for Cyprus",
  description:
    "Brave Gorkha Manpower Services Pvt. Ltd. is a Kathmandu-based manpower agency connecting Nepalese workers with employment opportunities in Cyprus across hospitality, housekeeping, cleaning, agriculture and domestic services.",
  address: "Samakhusi Town Planning-26, Kathmandu, Nepal",
  addressParts: {
    street: "Samakhusi Town Planning-26",
    city: "Kathmandu",
    country: "NP",
  },
  email: "bravegorkhamanpower@gmail.com",
  landline: { display: "+977 1 4975919", tel: "+97714975919" },
  mobiles: [
    { display: "+977 9818290427", tel: "+9779818290427" },
    { display: "+977 9813863302", tel: "+9779813863302" },
  ],
  whatsapp: "9779818290427",
  mapQuery: "Samakhusi, Kathmandu, Nepal",
  // Add official profile URLs here. The footer only renders links that are filled in.
  social: { facebook: "", instagram: "", linkedin: "", tiktok: "" } as Record<string, string>,
} as const;

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Our Services", href: "#services" },
  { label: "Job Categories", href: "#jobs" },
  { label: "Recruitment Process", href: "#process" },
  { label: "Employers", href: "#employers" },
  { label: "Contact Us", href: "#contact" },
];

export const whatsappLink = (text?: string) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
