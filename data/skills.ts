import type { Locale } from "@/lib/i18n";

type Skill = {
  name: string;
  href: string;
  /** Fichier dans /public/assets/technos_icon */
  icon: string;
  iconClassName?: string;
  /** Compense la marge transparente de certaines icônes pour les aligner. */
  offset?: boolean;
};

type SkillGroup = {
  label: Record<Locale, string>;
  labelClassName?: string;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    label: { fr: "languages", en: "languages" },
    skills: [
      { name: "javascript", href: "https://developer.mozilla.org/fr/docs/Web/JavaScript", icon: "js_icon.png" },
      { name: "typescript", href: "https://www.typescriptlang.org/", icon: "ts_icon.png", iconClassName: "size-5", offset: true },
    ],
  },
  {
    label: { fr: "frameworks & librarys", en: "frameworks & librarys" },
    labelClassName: "w-[164px]",
    skills: [
      { name: "nextjs", href: "https://nextjs.org/", icon: "next_icon.png" },
      { name: "reactjs", href: "https://fr.react.dev/", icon: "react_icon.png" },
      { name: "tailwindcss", href: "https://tailwindcss.com/", icon: "tailwind_icon.png", iconClassName: "size-4 w-6" },
      { name: "framer motion", href: "https://www.framer.com/motion/", icon: "framer_motion_icon.png" },
      { name: "zustand", href: "https://zustand-demo.pmnd.rs/", icon: "zustand_icon.webp" },
      { name: "shadcn/ui", href: "https://ui.shadcn.com/", icon: "shadcn_icon.png" },
      { name: "zod", href: "https://zod.dev/", icon: "zod_icon.webp" },
    ],
  },
  {
    label: { fr: "design & video", en: "design & video" },
    labelClassName: "w-[111px]",
    skills: [
      { name: "figma", href: "https://www.figma.com/fr-fr/", icon: "figma_icon.png" },
      { name: "photoshop", href: "https://www.adobe.com/fr/products/photoshop.html", icon: "photoshop_icon.png", iconClassName: "size-6", offset: true },
      { name: "illustrator", href: "https://www.adobe.com/fr/products/illustrator.html", icon: "illustrator_icon.png", iconClassName: "size-6", offset: true },
      { name: "premiere pro", href: "https://www.adobe.com/fr/products/premiere.html", icon: "premiere_icon.png", iconClassName: "size-6", offset: true },
    ],
  },
  {
    label: { fr: "backend", en: "backend" },
    skills: [
      { name: "nodejs", href: "https://nodejs.org/fr", icon: "nodejs_icon.png", iconClassName: "size-4 h-5" },
      { name: "expressjs", href: "https://expressjs.com/", icon: "express_icon.png" },
      { name: "server actions", href: "https://nodejs.org/fr", icon: "next_icon.png" },
      { name: "prisma", href: "https://www.prisma.io/", icon: "prisma_icon.png" },
      { name: "mongodb", href: "https://www.mongodb.com/fr-fr", icon: "mongodb_icon.png" },
      { name: "supabase", href: "https://supabase.com/", icon: "supabase_icon.png", iconClassName: "size-4 h-5" },
      { name: "postgresql", href: "https://www.postgresql.org/", icon: "postgresql_icon.png" },
    ],
  },
  {
    label: { fr: "autres", en: "others" },
    skills: [
      { name: "github", href: "https://github.com/", icon: "github_icon.png", iconClassName: "size-5", offset: true },
      { name: "git", href: "https://git-scm.com/", icon: "git_icon.png", iconClassName: "size-5" },
      { name: "vercel", href: "https://vercel.com/home", icon: "vercel_icon.svg" },
      { name: "netlify", href: "https://www.netlify.com/", icon: "netlify_icon.png" },
      { name: "render", href: "https://render.com/", icon: "render_icon.png" },
      { name: "heroku", href: "https://www.heroku.com/home", icon: "heroku_icon.png" },
      { name: "open ai", href: "https://openai.com/fr-FR/", icon: "chatgpt_icon.png", iconClassName: "size-5", offset: true },
    ],
  },
];
