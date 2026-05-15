export type HeroSlide = {
  id: string;
  image: string;
  alt: string;
  tag: string;
  headline: string;
};

/** Verified Unsplash URLs — phone / repair themed, 1920px for hero sharpness. */
export const heroSlides: HeroSlide[] = [
  {
    id: "iphone-display",
    image:
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=1920&q=90&auto=format&fit=crop",
    alt: "Modern smartphone with pristine display",
    tag: "Display",
    headline: "Crystal-clear OLED & glass replacement",
  },
  {
    id: "samsung-flagship",
    image:
      "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=1920&q=90&auto=format&fit=crop",
    alt: "Samsung Galaxy smartphone on a minimal desk",
    tag: "Samsung",
    headline: "Curved AMOLED screens restored with care",
  },
  {
    id: "multi-device",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1920&q=90&auto=format&fit=crop",
    alt: "Several smartphones laid out for service",
    tag: "Studio",
    headline: "Every brand. One calm, expert bench.",
  },
  {
    id: "board-repair",
    image:
      "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=1920&q=90&auto=format&fit=crop",
    alt: "Phone repair tools and components on a work surface",
    tag: "Diagnostics",
    headline: "Board-level work when others say no",
  },
  {
    id: "iphone-classic",
    image:
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=1920&q=90&auto=format&fit=crop",
    alt: "iPhone held in hand with soft natural light",
    tag: "Apple",
    headline: "True Tone, Face ID & charging — tested before return",
  },
];

export const HERO_SLIDE_MS = 6000;
