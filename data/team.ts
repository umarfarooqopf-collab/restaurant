/**
 * TEAM — edit per client. Shown on the About page.
 * Set to an empty array [] to hide the team section.
 */
export type TeamMember = {
  name: string;
  role: string;
  bio?: string;
  image: string;
};

export const team: TeamMember[] = [
  {
    name: "Alex Rivera",
    role: "Head Chef",
    bio: "Fifteen years in wood-fired kitchens, obsessed with seasonal produce.",
    image: "/images/team/head-chef.jpg",
  },
  {
    name: "Morgan Lee",
    role: "Pastry Chef",
    bio: "Bakes every bread and dessert in-house, every day.",
    image: "/images/team/pastry-chef.jpg",
  },
  {
    name: "Jordan Hale",
    role: "Restaurant Manager",
    bio: "Keeps the room warm and the wine list interesting.",
    image: "/images/team/manager.jpg",
  },
];
