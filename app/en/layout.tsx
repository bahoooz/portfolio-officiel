import type { ReactNode } from "react";
import RootDocument from "@/app/components/RootDocument";
import { rootMetadata } from "@/lib/metadata";

export const metadata = rootMetadata;

export default function RootLayout({ children }: { children: ReactNode }) {
  return <RootDocument locale="en">{children}</RootDocument>;
}
