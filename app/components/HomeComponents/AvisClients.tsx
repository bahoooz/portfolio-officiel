import { reviews } from "@/data/reviews";
import { getDictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import { socialLinks } from "@/lib/site";
import CardAvisClient from "./CardAvisClient";
import RevealSection from "./RevealSection";

export default function AvisClients({ locale }: { locale: Locale }) {
  const { home } = getDictionary(locale);

  return (
    <RevealSection className="flex justify-center my-24 lg:my-36">
      <div className="section-width">
        <h2 className="section-title mb-12 lg:mb-16">{home.reviewsTitle}</h2>
        <div className="flex overflow-x-scroll pb-2 scrollbar-custom">
          <ul className="flex gap-6">
            {reviews.map((review) => (
              <CardAvisClient key={review.name} review={review} locale={locale} />
            ))}
          </ul>
        </div>
        <div className="flex justify-center">
          <a
            target="_blank"
            href={socialLinks.googleReviews}
            className="mt-8 text-lightBrown dark:text-darkYellow underline text-center"
          >
            {home.allReviews}
          </a>
        </div>
      </div>
    </RevealSection>
  );
}
