import Image from "next/image";
import { technoIcons, type TechnoName } from "@/data/technos";

export default function Techno({ name }: { name: TechnoName }) {
  return (
    <li className="flex justify-center items-center dark:bg-black/30 bg-darkBrown/40 px-6 lg:px-4 w-fit py-2 rounded-md gap-3">
      {/* Icônes de 1 à 5 Ko : rien à gagner à les optimiser */}
      <Image
        src={technoIcons[name]}
        width={27}
        height={27}
        alt=""
        className="w-auto h-5"
        unoptimized
      />
      <p className="text-white dark:text-lightYellow">{name}</p>
    </li>
  );
}
