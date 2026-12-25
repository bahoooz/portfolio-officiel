import * as motion from "motion/react-client";
import Image from "next/image";
import Link from "next/link";
import { getDictionary } from "@/lib/dictionaries";
import { type Locale, localePath } from "@/lib/i18n";
import { socialLinks } from "@/lib/site";
import ScrollHint from "./ScrollHint";

export default function Header({ locale }: { locale: Locale }) {
  const { home } = getDictionary(locale);

  const links = [
    {
      name: "linkedin",
      href: socialLinks.linkedin,
      className: "bg-[rgb(10,102,194,.5)]",
      iconClassName: "group-hover:scale-[170%]",
    },
    {
      name: "fiverr",
      href: socialLinks.fiverr,
      className: "bg-[rgb(29,191,115,.5)]",
      iconClassName: "group-hover:scale-[170%]",
    },
    {
      name: "github",
      href: socialLinks.github,
      className: "bg-[rgba(148,148,148,0.5)]",
      iconClassName: "group-hover:scale-[190%]",
    },
    {
      name: "gmail",
      href: localePath(locale, "/contact"),
      className: "bg-[rgb(229,57,53,.5)]",
      iconClassName: "group-hover:scale-[125%]",
    },
  ];

  return (
    <header className="z-10 relative min-h-screen pt-40 lg:pt-32 pb-24 xl:pt-40">
      <div className="absolute w-full h-full bg-black/10 top-0 -z-10 dark:hidden" />
      {/* Une seule vidéo sombre, inversée par filtre CSS pour le thème clair */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover -z-20 -hue-rotate-180 invert brightness-50 dark:filter-none"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="/assets/bg-portfolio-video.mp4" type="video/mp4" />
      </video>
      <div className="absolute w-full h-full bg-[#8f67fd]/10 dark:bg-[#120731]/70 top-0 -z-20 dark:-z-[5]" />
      <div className="flex justify-center items-center flex-col lg:flex-row lg:items-end lg:gap-24 xl:gap-32">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex flex-col gap-4 md:gap-5 xl:gap-6">
            <h1 className="dark:text-white text-black font-bold text-2xl sm:text-3xl md:text-4xl xl:text-[40px]/10">
              {home.title}
            </h1>
            <h2 className="dark:text-lightYellow text-lightBrown font-bold text-xl sm:text-2xl md:text-3xl xl:text-4xl">
              Julien Brault--Chérif
            </h2>
            <h3 className="dark:text-darkYellow text-darkBrown font-bold text-xl sm:text-2xl md:text-3xl">
              {home.specialty}
            </h3>
          </div>
          <p className="mt-10 md:mt-16 lg:my-32 lg:mb-0 dark:font-extralight font-light dark:text-white text-black">
            &quot;{home.citation}&quot; <br className="sm:hidden" /> -{" "}
            <span className="dark:text-lightYellow text-lightBrown">
              {home.author}
            </span>
          </p>
        </motion.div>
        <motion.div
          className="flex justify-center items-center rounded-lg overflow-hidden lg:h-96 w-40 lg:w-80 mt-4 mb-8"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Image
            src="/assets/logo_portfolio_light.png"
            width={512}
            height={512}
            sizes="(min-width: 1024px) 320px, 160px"
            alt="logo"
            className="dark:hidden object-cover w-full"
          />
          <Image
            src="/assets/logo_portfolio_dark.png"
            width={512}
            height={512}
            sizes="(min-width: 1024px) 320px, 160px"
            alt="logo"
            className="hidden dark:block object-cover w-full"
          />
        </motion.div>
      </div>
      <div className="flex justify-center gap-5 sm:gap-8 lg:mt-24">
        {links.map(({ name, href, className, iconClassName }, index) => (
          <motion.div
            key={name}
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
          >
            <Link
              href={href}
              target={href.startsWith("/") ? undefined : "_blank"}
              className={`rounded-full h-14 w-14 flex items-center justify-center group overflow-hidden ${className}`}
            >
              <Image
                src={`/assets/${name}_icon.svg`}
                alt={`${name} icon`}
                width={36}
                height={36}
                className={`duration-300 transition-all ${iconClassName}`}
              />
            </Link>
          </motion.div>
        ))}
      </div>
      <div className="flex justify-center items-center">
        <ScrollHint label={home.discover} />
      </div>
    </header>
  );
}
