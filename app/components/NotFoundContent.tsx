import { House } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { type Locale, localePath } from "@/lib/i18n";

export default function NotFoundContent({ locale }: { locale: Locale }) {
  return (
    <div className="h-screen py-32 flex items-center justify-center">
      <div className="flex flex-col gap-8 w-[302px] sm:w-fit">
        <span className="text-2xl uppercase">Erreur 404 / Error 404</span>
        <h1 className="dark:text-lightYellow text-darkBrown text-xl">
          La page que vous recherchez n&apos;existe pas ou plus / <br /> The page
          you are looking for does not exist or no longer exists
        </h1>
        <Link
          href={localePath(locale)}
          className="flex items-center bg-darkBrown text-bgColorLight dark:bg-lightYellow dark:text-bgColorDark px-8 w-fit py-3 gap-3 rounded-xl font-medium hover:bg-darkBrown/75 dark:hover:bg-lightYellow/75"
        >
          <House size={26} weight="fill" /> Retourner à l&apos;accueil / Return to
          home
        </Link>
      </div>
    </div>
  );
}
