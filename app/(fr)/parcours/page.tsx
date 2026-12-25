import ParcoursPage from "@/app/components/ParcoursPage";
import { getDictionary } from "@/lib/dictionaries";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata("fr", "/parcours", getDictionary("fr").parcours.metadata);

export default function Page() {
  return <ParcoursPage locale="fr" />;
}
