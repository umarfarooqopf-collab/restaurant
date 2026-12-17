/**
 * OFFERS — edit per client. Shown on the home page.
 * Set to an empty array [] to hide the offers section.
 */
export type Offer = {
  title: string;
  description: string;
  /** Short highlight, e.g. "Tue–Thu" or "20% off" */
  badge?: string;
  image: string;
  cta?: { label: string; href: string };
};

export const offers: Offer[] = [
  {
    title: "Weekday Lunch Set",
    description: "Two courses and a drink, Monday to Friday from 12:00 to 15:00.",
    badge: "Mon – Fri",
    image: "/images/offers/lunch-set.jpg",
    cta: { label: "See the menu", href: "/menu" },
  },
  {
    title: "Private Dining",
    description: "Our private room seats up to 20 guests for birthdays, work dinners and celebrations.",
    badge: "Up to 20 guests",
    image: "/images/offers/private-dining.jpg",
    cta: { label: "Enquire", href: "/contact" },
  },
];
