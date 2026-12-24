import Image from "next/image";

/** Diamant décoratif, clair ou sombre selon le thème. */
export default function Diamond({ className }: { className: string }) {
  return (
    <>
      <Image
        src="/assets/diamond_icon.png"
        alt=""
        width={64}
        height={64}
        className={`absolute hidden dark:block ${className}`}
      />
      <Image
        src="/assets/diamond_icon_black.png"
        alt=""
        width={64}
        height={64}
        className={`absolute dark:hidden ${className}`}
      />
    </>
  );
}
