import type { ReactNode } from "react";
import type { Locale } from "./i18n";

const frenchHighlight = "text-darkBrown dark:text-darkYellow";
const englishHighlight = "text-lightBrown dark:text-darkYellow";

const commonHomeKeywords = [
  "Next.js",
  "NextJS",
  "React",
  "ReactJS",
  "TailwindCSS",
  "Tailwind",
  "Typescript",
  "Node.js",
  "Express",
  "MongoDB",
  "Javascript",
  "HTML",
  "CSS",
  "Supabase",
];

type PageMetadata = { title: string; description: string; keywords: string[] };

export type Dictionary = {
  nav: Record<
    | "quote"
    | "home"
    | "projects"
    | "background"
    | "contact"
    | "openMenu"
    | "closeMenu"
    | "toggleTheme"
    | "switchLanguage",
    string
  >;
  footer: { home: string; findMe: string };
  home: {
    metadata: PageMetadata;
    title: string;
    specialty: string;
    citation: string;
    author: string;
    discover: string;
    aboutTitle: string;
    aboutText: ReactNode;
    downloadCv: string;
    allProjects: string;
    reviewsTitle: string;
    allReviews: string;
    skillsTitle: string;
  };
  portfolio: { metadata: PageMetadata; title: string };
  project: Record<"metadataSuffix" | "back" | "visit" | "demo" | "github", string>;
  parcours: { metadata: PageMetadata; text: ReactNode };
  contact: {
    metadata: PageMetadata;
    title: string;
    form: Record<
      | "email"
      | "lastname"
      | "firstname"
      | "commentary"
      | "send"
      | "invalidEmail"
      | "invalidLastname"
      | "invalidFirstname"
      | "commentaryTooShort"
      | "commentaryTooLong"
      | "success"
      | "failure",
      string
    >;
  };
};

const fr: Dictionary = {
  nav: {
    quote: "Obtenir un devis",
    home: "Accueil",
    projects: "Galerie des projets",
    background: "Mon parcours",
    contact: "Me contacter",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    toggleTheme: "Changer de thème",
    switchLanguage: "Switch to English",
  },
  footer: { home: "Accueil", findMe: "Où me retrouver" },
  home: {
    metadata: {
      title: "Portfolio Bahoz - Freelance 🤖",
      description:
        "Développeur web & designer UX / UI en freelance sur Paris, n'hésitez pas à faire un tour !",
      keywords: [
        "Développeur web",
        "Portfolio",
        "Paris",
        "Bahoz",
        "Web development",
        "Freelance",
        "Web",
        "Development",
        "Développeur",
        ...commonHomeKeywords,
      ],
    },
    title: "Développeur Web à Paris",
    specialty: "Full stack & design",
    citation: "Notre vie est ce qu'en font nos pensées.",
    author: "Marc Aurèle",
    discover: "Découvrir la suite",
    aboutTitle: "À propos de moi",
    aboutText: (
      <>
        Développeur web ambitieux avec{" "}
        <span className={frenchHighlight}>2 ans d&apos;expérience</span>, initié
        au développement web par la formation &quot;La Toile&quot; de{" "}
        <span className={frenchHighlight}>l&apos;emlyon business school</span>{" "}
        4ème meilleure école de commerce française. Formé en autodidacte en
        suivant de nombreux tutoriels sur internet j&apos;ai pu réaliser de
        nombreux projets personnels et également en commençant le{" "}
        <span className={frenchHighlight}>freelancing avec Fiverr</span>{" "}
        j&apos;ai pu me faire mes premiers clients et travailler sur des projets
        plus concrêts.
      </>
    ),
    downloadCv: "Télécharger mon CV",
    allProjects: "Voir tous les projets",
    reviewsTitle: "Avis clients",
    allReviews: "Voir tous les avis",
    skillsTitle: "Mes Skills",
  },
  portfolio: {
    metadata: {
      title: "Galerie des projets - Portfolio Bahoz 🤖",
      description:
        "Tous mes projets sont disponibles sur cette page et classés par année.",
      keywords: [
        "portfolio",
        "projets",
        "Bahoz",
        "développement web",
        "développement mobile",
        "IA",
        "UI",
        "UX",
        "React",
        "Next.js",
        "projets freelance",
      ],
    },
    title: "Galerie des projets",
  },
  project: {
    metadataSuffix: "Portfolio Bahoz 🤖",
    back: "Retour aux projets",
    visit: "Visiter le site",
    demo: "Voir la démo",
    github: "Code source sur GitHub",
  },
  parcours: {
    metadata: {
      title: "Parcours - Portfolio Bahoz 🤖",
      description: "Mon parcours de A à Z en tant que développeur web full stack.",
      keywords: ["parcours", "background", "chemin", "experience", "dev web"],
    },
    text: (
      <>
        Cette page est en cours de création... <br /> Revenez dans quelques
        temps 😎
      </>
    ),
  },
  contact: {
    metadata: {
      title: "Contact - Portfolio Bahoz 🤖",
      description:
        "Contactez moi, développeur web freelance à Paris. Discutons de vos projets et travaillons ensemble.",
      keywords: [
        "Contact développeur web",
        "Freelance Paris",
        "Bahoz",
        "Projets web",
        "Développement web",
        "Développeur web",
        "Contact",
      ],
    },
    title: "Formulaire de contact",
    form: {
      email: "email",
      lastname: "nom",
      firstname: "prénom",
      commentary: "commentaire",
      send: "Envoyer",
      invalidEmail: "Veuillez entrer un email valide.",
      invalidLastname: "Le nom de famille ne doit pas contenir de chiffres.",
      invalidFirstname: "Le prénom ne doit pas contenir de chiffres.",
      commentaryTooShort: "Veuillez entrer au moins 10 caractères.",
      commentaryTooLong: "Veuillez ne pas dépasser 3000 caractères.",
      success:
        "Merci à vous d'avoir rempli le formulaire, une réponse vous sera communiqué sous 24h maximum 👍",
      failure: "Une erreur s'est produite, veuillez réessayez.",
    },
  },
};

const en: Dictionary = {
  nav: {
    quote: "Get a quote",
    home: "Home",
    projects: "Projects galery",
    background: "My background",
    contact: "Contact me",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    toggleTheme: "Toggle theme",
    switchLanguage: "Passer en français",
  },
  footer: { home: "Home", findMe: "Where to find me" },
  home: {
    metadata: {
      title: "Bahoz Portfolio - Freelance 🤖",
      description:
        "Web developer & UX/UI designer freelance based in Paris, feel free to take a look!",
      keywords: [
        "Web developer",
        "Portfolio",
        "Paris",
        "Bahoz",
        "Web development",
        "Freelance",
        "Web",
        "Development",
        "Developer",
        ...commonHomeKeywords,
      ],
    },
    title: "Web Developer in Paris",
    specialty: "Full stack & design",
    citation: "Our life is what our thoughts make it.",
    author: "Marc Aurèle",
    discover: "Discover the rest",
    aboutTitle: "About me",
    aboutText: (
      <>
        Ambitious web developer with{" "}
        <span className={englishHighlight}>2 years of experience</span>,
        introduced to web development through the &quot;La Toile&quot; training
        at <span className={englishHighlight}>Emlyon business school</span> 4th
        best French business school. Self-taught by following numerous tutorials
        on the internet, I was able to carry out numerous personal projects and
        also by starting{" "}
        <span className={englishHighlight}>freelancing with Fiverr</span> I was
        able to get my first clients and work on more concrete projects.
      </>
    ),
    downloadCv: "Download my CV",
    allProjects: "See all projects",
    reviewsTitle: "Customer reviews",
    allReviews: "See all reviews",
    skillsTitle: "My Skills",
  },
  portfolio: {
    metadata: {
      title: "Project Gallery - Bahoz Portfolio 🤖",
      description: "All my projects are available on this page and sorted by year.",
      keywords: [
        "portfolio",
        "projects",
        "Bahoz",
        "web development",
        "mobile development",
        "AI",
        "UI",
        "UX",
        "React",
        "Next.js",
        "freelance projects",
      ],
    },
    title: "Projects gallery",
  },
  project: {
    metadataSuffix: "Bahoz Portfolio 🤖",
    back: "Back to projects",
    visit: "Visit website",
    demo: "Watch the demo",
    github: "Source code on GitHub",
  },
  parcours: {
    metadata: {
      title: "My Journey - Bahoz Portfolio 🤖",
      description: "My journey from A to Z as a full-stack web developer.",
      keywords: ["journey", "background", "path", "experience", "web dev"],
    },
    text: (
      <>
        This page is under construction... <br /> Come back in a few times 😎
      </>
    ),
  },
  contact: {
    metadata: {
      title: "Contact - Bahoz Portfolio 🤖",
      description:
        "Get in touch with me, a freelance web developer based in Paris. Let’s talk about your projects and work together.",
      keywords: [
        "Contact web developer",
        "Freelance Paris",
        "Bahoz",
        "Web projects",
        "Web development",
        "Web developer",
        "Contact",
      ],
    },
    title: "Contact Form",
    form: {
      email: "email",
      lastname: "last name",
      firstname: "first name",
      commentary: "commentary",
      send: "Send",
      invalidEmail: "Please enter a valid email.",
      invalidLastname: "Last name must not contain numbers.",
      invalidFirstname: "First name must not contain numbers.",
      commentaryTooShort: "Please enter at least 10 characters.",
      commentaryTooLong: "Please do not exceed 3000 characters.",
      success:
        "Thank you for filling out the form, a response will be sent within 24 hours maximum 👍",
      failure: "An error occurred, please try again.",
    },
  },
};

const dictionaries: Record<Locale, Dictionary> = { fr, en };

export function getDictionary(locale: Locale) {
  return dictionaries[locale];
}
