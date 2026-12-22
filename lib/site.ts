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
  // Add official profile URLs here. The footer only shows links that are filled in.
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

export const mailLink = (subject: string, body = "") =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;

export const messages = {
  general: "Hello Brave Gorkha, I would like to enquire about opportunities in Cyprus.",
  apply: "Hello Brave Gorkha, I would like to apply for a job in Cyprus.",
  job: (title: string) => `Hello Brave Gorkha, I would like to enquire about the ${title} job in Cyprus.`,
  employer:
    "Hello Brave Gorkha, I am an employer in Cyprus and would like to request manpower.\n\nCompany:\nContact person:\nJob category:\nNumber of workers:\nRequirements:",
};
