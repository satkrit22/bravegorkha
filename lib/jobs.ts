// Edit this file to change the job categories shown on the site.
// Availability is enquiry-based: no vacancies, salaries or employers are listed.

export type JobCategory = {
  slug: string;
  title: string;
  description: string;
  icon: "sushi" | "chef" | "waiter" | "housekeeping" | "cleaner" | "agri" | "reception" | "domestic";
  alt: string;
};

export const jobs: JobCategory[] = [
  {
    slug: "sushi-cook",
    title: "Sushi Cook",
    description: "Opportunities for candidates experienced in sushi preparation and Japanese cuisine.",
    icon: "sushi",
    alt: "Chef preparing sushi in a restaurant kitchen",
  },
  {
    slug: "continental-cook",
    title: "Continental Cook",
    description:
      "Opportunities for experienced cooks specializing in continental cuisine and professional kitchen operations.",
    icon: "chef",
    alt: "Cook working in a professional kitchen",
  },
  {
    slug: "waiter-waitress",
    title: "Waiter / Waitress",
    description: "Restaurant and hospitality service opportunities for candidates with customer service skills.",
    icon: "waiter",
    alt: "Waiter serving guests at a restaurant",
  },
  {
    slug: "housekeeping-staff",
    title: "Housekeeping Staff",
    description: "Hotel and accommodation housekeeping opportunities, including room cleaning and maintenance.",
    icon: "housekeeping",
    alt: "Housekeeper preparing a hotel room",
  },
  {
    slug: "cleaner",
    title: "Cleaner",
    description: "Cleaning and sanitation opportunities in different workplace environments.",
    icon: "cleaner",
    alt: "Cleaner at work in a commercial building",
  },
  {
    slug: "agriculture-worker",
    title: "Agriculture Worker",
    description: "Agricultural and farm-related employment opportunities.",
    icon: "agri",
    alt: "Farm worker in an agricultural field",
  },
  {
    slug: "receptionist",
    title: "Receptionist",
    description: "Front desk, guest reception and customer assistance opportunities.",
    icon: "reception",
    alt: "Receptionist at a hotel front desk",
  },
  {
    slug: "domestic-worker",
    title: "Domestic Worker",
    description: "Household assistance and domestic service employment opportunities.",
    icon: "domestic",
    alt: "Domestic worker assisting in a home",
  },
];

export const jobTitles = jobs.map((j) => j.title);

export const employerCategories = [
  "Professional kitchen staff",
  "Hospitality and restaurant staff",
  "Housekeeping personnel",
  "Cleaning staff",
  "Agriculture workers",
  "Domestic workers",
];

export const employerFormCategories = [...jobTitles, "Other"];

export const gallerySlots = [
  { slug: "restaurant", label: "Restaurant and hospitality", alt: "Restaurant dining room set for service" },
  { slug: "chefs", label: "Professional kitchens", alt: "Chefs working together in a professional kitchen" },
  { slug: "housekeeping", label: "Hotel housekeeping", alt: "Hotel room prepared by housekeeping staff" },
  { slug: "service", label: "Restaurant service", alt: "Waiting staff serving at a restaurant table" },
  { slug: "farm", label: "Agriculture and farm work", alt: "Workers harvesting crops on a farm" },
  { slug: "workforce", label: "Our workforce", alt: "Team of professional workers" },
];
