const icon = (file: string) => `/assets/technos_icon/${file}`;

/** Icônes des technos affichées sur les pages projet. */
export const technoIcons = {
  Nextjs: icon("next_icon.png"),
  NextAuth: icon("nextauth_icon.png"),
  Stripe: icon("stripe_icon.png"),
  TailwindCSS: icon("tailwind_icon.png"),
  React: icon("react_icon.png"),
  Nodejs: icon("nodejs_icon.png"),
  MongoDB: icon("mongodb_icon.png"),
  Expressjs: icon("express_icon.png"),
  HTML: icon("html_icon.png"),
  CSS: icon("css_icon.png"),
  Javascript: icon("js_icon.png"),
  Typescript: icon("ts_icon.png"),
  "Framer Motion": icon("framer_motion_icon.png"),
  Supabase: icon("supabase_icon.png"),
  OpenAI: icon("chatgpt_icon.png"),
  Postgresql: icon("postgresql_icon.png"),
  Zustand: icon("zustand_icon.webp"),
  Prisma: icon("prisma_icon.png"),
  Vercel: icon("vercel_icon.svg"),
  Render: icon("render_icon.png"),
  Netlify: icon("netlify_icon.png"),
  Figma: icon("figma_icon.png"),
};

export type TechnoName = keyof typeof technoIcons;
