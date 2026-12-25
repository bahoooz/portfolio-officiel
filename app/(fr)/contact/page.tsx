import ContactPage from "@/app/components/ContactComponents/ContactPage";
import { getDictionary } from "@/lib/dictionaries";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata("fr", "/contact", getDictionary("fr").contact.metadata);

export default function Page() {
  return <ContactPage locale="fr" />;
}
