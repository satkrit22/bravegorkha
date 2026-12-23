// People shown in the "Why Choose Brave Gorkha?" section.
//
// IMPORTANT: the leadership messages below are DRAFTS written from the company's approved
// mission and values. Each person should read and approve (or rewrite) their own message.
//
// Names are optional. When `name` is left out, the card shows the role as its heading.
// Add a name by filling in `name: "Full Name"`.

export type Leader = {
  role: string;
  name?: string;
  photo: string;
  message: string[]; // paragraphs
};

export type TeamMember = {
  role: string;
  name?: string;
  photo: string;
  bio?: string;
  caption?: string;
};

export const leaders: Leader[] = [
  {
    role: "Director",
    name: "Paru Gurung", // taken from the nameplate on the desk in the photo; please confirm the spelling
    photo: "/images/team/director.jpeg",
    message: [
      "Brave Gorkha exists to connect capable Nepalese workers with suitable employment opportunities in Cyprus. We believe recruitment must be professional, transparent and responsible, so we explain each step clearly and we never promise what we cannot guarantee.",
      "Whether you are a job seeker in Nepal or an employer in Cyprus, we welcome your enquiry and we will answer you honestly.",
    ],
  },
  {
    role: "General Manager",
    photo: "/images/team/general-manager.jpeg",
    message: [
      "Our work is to make the recruitment journey simpler for both sides. For employers in Cyprus, we look for candidates whose experience matches the role. For candidates, we explain what each step involves and what documents are needed.",
      "We recruit across hospitality, housekeeping, cleaning, agriculture and domestic services, and we keep our focus on Cyprus so that we can do that work well.",
    ],
  },
  {
    role: "Manager",
    photo: "/images/team/manager.jpeg",
    message: [
      "Every enquiry that reaches our office receives a personal reply. If you are not sure which job category suits your experience, call or message us and we will help you understand the opportunities and the next steps.",
      "Outcomes depend on employer selection and on legal requirements, and we will always be upfront with you about that.",
    ],
  },
];

export const members: TeamMember[] = [
  {
    role: "Documentation",
    photo: "/images/team/documentation.jpeg",
    bio: "Guides selected candidates through the applicable documentation and legal recruitment procedures.",
  },
  {
    role: "Reception",
    photo: "/images/team/reception.jpeg",
    bio: "Welcomes visitors and callers to our Kathmandu office and handles first enquiries.",
  },
  {
    role: "Team member",
    photo: "/images/team/staff1.jpeg",
    bio: "Part of the Brave Gorkha team at our Kathmandu office.",
  },
];

export const office = {
  title: "Our classroom",
  photo: "/images/team/class.jpeg",
  alt: "Candidates seated at desks in the Brave Gorkha classroom",
};
