/**
 * TESTIMONIALS — edit per client. Shown in the home page slider.
 * rating: 1–5 (optional)
 */
export type Testimonial = {
  quote: string;
  author: string;
  source?: string;
  rating?: number;
};

export const testimonials: Testimonial[] = [
  {
    quote: "The ribeye was cooked perfectly and the staff made our anniversary feel special. We'll be back soon.",
    author: "Sarah M.",
    source: "Google review",
    rating: 5,
  },
  {
    quote: "Best pizza crust in town, hands down. The chilli honey wings are a must.",
    author: "James T.",
    source: "Google review",
    rating: 5,
  },
  {
    quote: "Warm room, great wine list, and they were brilliant with my gluten-free requests.",
    author: "Priya K.",
    source: "TripAdvisor",
    rating: 4,
  },
];
