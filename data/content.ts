/**
 * ============================================================
 *  PAGE COPY — headings, paragraphs and page images. Edit per client.
 * ============================================================
 * The restaurant name, contact details and hours come from
 * config/site.ts, so you don't need to repeat them here.
 */

export const content = {
  home: {
    hero: {
      eyebrow: "Open daily from noon",
      title: "Fire-cooked food, made to be shared",
      text: "Seasonal plates, wood-fired pizza and a wine list worth lingering over, in a room that feels like home.",
      image: "/images/pages/hero.jpg",
      imageAlt: "A table of wood-fired dishes ready to share",
      primaryCta: { label: "Book a table", href: "/reservations" },
      secondaryCta: { label: "View the menu", href: "/menu" },
    },
    popular: {
      eyebrow: "Guest favourites",
      title: "Most-loved dishes",
      cta: { label: "Full menu", href: "/menu" },
      /** Max number of "popular"-tagged menu items to show */
      limit: 4,
    },
    about: {
      eyebrow: "Our story",
      title: "A neighbourhood kitchen built around the fire",
      text: "We opened with one oak-fired oven and a simple idea: cook honest food from good ingredients, and look after everyone who walks through the door.",
      image: "/images/pages/about-preview.jpg",
      imageAlt: "Chef placing bread into the oven",
      cta: { label: "Read our story", href: "/about" },
    },
    offers: {
      eyebrow: "Something special",
      title: "Offers & events",
    },
    testimonials: {
      eyebrow: "Kind words",
      title: "What our guests say",
    },
    gallery: {
      eyebrow: "Take a look",
      title: "Inside the restaurant",
      cta: { label: "Open gallery", href: "/gallery" },
      homePreviewCount: 4,
    },
    visit: {
      eyebrow: "Visit us",
      title: "Find us & opening hours",
    },
    reserveBanner: {
      title: "Planning a visit?",
      text: "Book online in under a minute, or message us on WhatsApp.",
      cta: { label: "Book a table", href: "/reservations" },
    },
  },

  menu: {
    title: "Our menu",
    intro: "Everything is cooked fresh to order. Please tell us about any allergies when you order.",
    note: "Prices include tax. A discretionary service charge may be added for groups of 8 or more.",
  },

  about: {
    title: "Our story",
    intro: "Good food, cooked over fire, shared with good people.",
    image: "/images/pages/about.jpg",
    imageAlt: "The restaurant's dining room",
    paragraphs: [
      "We started with a single wood-fired oven, a handful of recipes and a lot of enthusiasm. Today our kitchen still revolves around the fire: breads, pizzas, meat and vegetables all pass through the flames.",
      "We buy from local farms and small producers whenever we can, and our menu changes with the seasons. Everything from the bread to the desserts is made in-house.",
      "Whether you're here for a quick lunch, a long dinner or a celebration, we want you to feel at home.",
    ],
    teamTitle: "Meet the team",
  },

  gallery: {
    title: "Gallery",
    intro: "A look at our room, our kitchen and our food.",
  },

  reservations: {
    title: "Book a table",
    intro: "Send us your booking request and we'll confirm by email or phone shortly. For same-day bookings, please call us.",
    successMessage: "Thank you! We've received your request and will confirm your booking shortly.",
  },

  contact: {
    title: "Contact us",
    intro: "Questions, events or feedback: we'd love to hear from you.",
    successMessage: "Thanks for getting in touch! We'll reply as soon as we can.",
  },

  notFound: {
    title: "Page not found",
    text: "Sorry, we couldn't find that page.",
    cta: { label: "Back to home", href: "/" },
  },
};
