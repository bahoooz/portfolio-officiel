import ParcoursPage from "@/app/components/ParcoursPage";
import { getDictionary } from "@/lib/dictionaries";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata("en", "/parcours", getDictionary("en").parcours.metadata);

export default function Page() {
  return <ParcoursPage locale="en" />;
}
