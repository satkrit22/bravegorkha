// Edit this file to change the jobs shown on the site.
// Availability is confirmed on enquiry: no vacancies, salaries or employer names are listed.

export type Job = {
  slug: string;
  title: string;
  sector: "Kitchen" | "Hospitality service" | "Housekeeping and cleaning" | "Agriculture" | "Domestic";
  description: string;
  duties: string[];
  image: string;
  alt: string;
};

export const jobs: Job[] = [
  {
    slug: "sushi-cook",
    title: "Sushi Cook",
    sector: "Kitchen",
    description: "Opportunities for candidates experienced in sushi preparation and Japanese cuisine.",
    duties: [
      "Prepare sushi, sashimi and rolls to order",
      "Handle, slice and store fish and ingredients safely",
      "Prepare sushi rice, sauces and garnishes",
      "Keep the station clean and follow food-hygiene rules",
    ],
    image: "/images/jobs/sushi-cook.webp",
    alt: "Chef's hands arranging sushi on a plate",
  },
  {
    slug: "continental-cook",
    title: "Continental Cook",
    sector: "Kitchen",
    description:
      "Opportunities for experienced cooks specializing in continental cuisine and professional kitchen operations.",
    duties: [
      "Prepare and cook continental dishes to the menu",
      "Work a kitchen station such as grill, sauté or cold section",
      "Follow recipes, portion control and food-safety standards",
      "Keep the kitchen and equipment clean",
    ],
    image: "/images/jobs/continental-cook.webp",
    alt: "Cook preparing food in a professional kitchen",
  },
  {
    slug: "waiter-waitress",
    title: "Waiter / Waitress",
    sector: "Hospitality service",
    description: "Restaurant and hospitality service opportunities for candidates with customer service skills.",
    duties: [
      "Welcome guests, take orders and serve food and drinks",
      "Set up and clear tables",
      "Handle bills and payments",
      "Answer guests' questions about the menu politely",
    ],
    image: "/images/jobs/waiter-waitress.webp",
    alt: "Waiter serving guests at a restaurant",
  },
  {
    slug: "housekeeping-staff",
    title: "Housekeeping Staff",
    sector: "Housekeeping and cleaning",
    description: "Hotel and accommodation housekeeping opportunities, including room cleaning and maintenance.",
    duties: [
      "Clean and make up guest rooms and bathrooms",
      "Change linen and restock toiletries",
      "Clean corridors and public areas",
      "Report maintenance issues and lost property",
    ],
    image: "/images/jobs/housekeeping-staff.webp",
    alt: "Housekeeper making a hotel bed",
  },
  {
    slug: "cleaner",
    title: "Cleaner",
    sector: "Housekeeping and cleaning",
    description: "Cleaning and sanitation opportunities in different workplace environments.",
    duties: [
      "Clean offices, shops, restaurants and public areas",
      "Sweep, mop, vacuum and sanitise surfaces",
      "Handle waste and cleaning products safely",
      "Restock cleaning supplies",
    ],
    image: "/images/jobs/cleaner.webp",
    alt: "Cleaner holding a bucket of cleaning supplies",
  },
  {
    slug: "agriculture-worker",
    title: "Agriculture Worker",
    sector: "Agriculture",
    description: "Agricultural and farm-related employment opportunities.",
    duties: [
      "Plant, weed and harvest crops",
      "Sort and pack produce",
      "Help with irrigation and look after hand tools",
      "Work outdoors, often seasonally",
    ],
    image: "/images/jobs/agriculture-worker.webp",
    alt: "Farm worker in a field of crops",
  },
  {
    slug: "receptionist",
    title: "Receptionist",
    sector: "Hospitality service",
    description: "Front desk, guest reception and customer assistance opportunities.",
    duties: [
      "Greet guests and visitors at the front desk",
      "Handle check-in, check-out and bookings",
      "Answer phone calls and emails",
      "Communicate clearly with guests, usually in English",
    ],
    image: "/images/jobs/receptionist.webp",
    alt: "Receptionist at a hotel front desk",
  },
  {
    slug: "domestic-worker",
    title: "Domestic Worker",
    sector: "Domestic",
    description: "Household assistance and domestic service employment opportunities.",
    duties: [
      "Clean the home, do laundry and ironing",
      "Prepare simple meals",
      "Help with everyday household tasks",
      "Keep the household tidy and organised",
    ],
    image: "/images/jobs/domestic-worker.webp",
    alt: "Domestic worker cleaning a bathroom",
  },
];

export const employerCategories = [
  "Professional kitchen staff",
  "Hospitality and restaurant staff",
  "Housekeeping personnel",
  "Cleaning staff",
  "Agriculture workers",
  "Domestic workers",
];
