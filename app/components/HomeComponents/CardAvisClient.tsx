import { Star } from "@phosphor-icons/react/ssr";
import type { Review } from "@/data/reviews";
import type { Locale } from "@/lib/i18n";

export default function CardAvisClient({
  review: { name, commentary, stars, releaseDate },
  locale,
}: {
  review: Review;
  locale: Locale;
}) {
  return (
    <li className="bg-lightYellow w-[250px] xl:w-full p-3 rounded-xl flex flex-col gap-6 h-fit">
      <div className="flex gap-3">
        <div className="w-16 h-16 rounded-sm overflow-hidden bg-black flex items-center justify-center">
          <span className="text-lightYellow text-3xl font-bold">
            {name.charAt(0)}
          </span>
        </div>
        <h3 className="max-w-[100px] text-xl text-lightBrown">{name}</h3>
      </div>
      <p className="text-sm">&quot;{commentary[locale]}&quot;</p>
      <div className="flex items-center justify-between">
        <p className="text-sm text-lightBrown dark:text-lightYellow">
          {releaseDate}
        </p>
        <div className="flex gap-1" role="img" aria-label={`${stars} / 5`}>
          {Array.from({ length: stars }, (_, index) => (
            <Star
              weight="fill"
              className="text-[#F0CE5B] dark:text-[#FFE167]"
              size={20}
              key={index}
            />
          ))}
        </div>
      </div>
    </li>
  );
}
