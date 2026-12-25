"use client";

import { CaretDown } from "@phosphor-icons/react";
import { motion } from "motion/react";

export default function ScrollHint({ label }: { label: string }) {
  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.1, delay: 0.9 }}
      onClick={() => window.scrollBy({ top: 720, behavior: "smooth" })}
      className="flex items-center font-light gap-3 mt-16 xl:mt-24 dark:text-white text-black lg:hover:text-[15px] transition-all"
    >
      {label} <CaretDown size={20} />
    </motion.button>
  );
}
