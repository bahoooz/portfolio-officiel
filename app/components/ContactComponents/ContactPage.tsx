import * as motion from "motion/react-client";
import { getDictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import ContactForm from "./ContactForm";

export default function ContactPage({ locale }: { locale: Locale }) {
  const { title, form } = getDictionary(locale).contact;

  return (
    <div className="py-12">
      <div className="flex justify-center">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-lightBrown dark:text-lightYellow text-2xl sm:text-3xl font-bold my-16 mt-24 md:my-24 xl:my-32 page-title-width"
        >
          {title}
        </motion.h1>
      </div>
      <ContactForm labels={form} />
    </div>
  );
}
