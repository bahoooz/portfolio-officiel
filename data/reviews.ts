import type { Locale } from "@/lib/i18n";

export type Review = {
  name: string;
  commentary: Record<Locale, string>;
  stars: number;
  releaseDate: string;
};

export const reviews: Review[] = [
  {
    name: "Karla Rodrigues",
    commentary: {
      fr: "Prestation réalisée avec grand professionnalisme pour mon activité professionnelle. Je recommande vivement !",
      en: "Prestation réalisée avec grand professionnalisme pour mon activité professionnelle. Je recommande vivement !",
    },
    stars: 5,
    releaseDate: "21/05/2025",
  },
  {
    name: "Maxime LUCCHI",
    commentary: {
      fr: "Je remercie Bahoz, pour sa rapidité et sa qualité de travail, je travail avec lui depuis plusieurs mois déjà et suis toujours très satisfait de ses services. Je recommande sans hésitation pour votre projet web",
      en: "I thank Bahoz, for his speed and his quality of work, I have been working with him for several months already and I am always very satisfied with his services. I recommend without hesitation for your web project",
    },
    stars: 5,
    releaseDate: "12/05/2025",
  },
  {
    name: "Arken Ice",
    commentary: {
      fr: "Développeur très pro, qui m'a créé un site à la hauteur de mes attentes, dans les temps, et avec des prix très intéressants !",
      en: "Very professional developer, who created a site to my expectations, on time, and with very interesting prices!",
    },
    stars: 5,
    releaseDate: "11/05/2025",
  },
];
