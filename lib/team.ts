// The people shown in "Meet our team" (Why Choose Brave Gorkha section).
// The section appears automatically once at least one member is listed.
//
// To add a person:
//   1. Put their photo in /public/images/team/ (for example ram-sharma.webp or .jpg)
//   2. Add an entry below. `photo` is the path starting with /images/team/
//
// Use real names, real roles and a short description written or approved by the person.

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  photo: string;
};

export const team: TeamMember[] = [
  // {
  //   name: "Full Name",
  //   role: "Job title",
  //   bio: "Two or three sentences about this person and what they do at Brave Gorkha.",
  //   photo: "/images/team/full-name.webp",
  // },
];
