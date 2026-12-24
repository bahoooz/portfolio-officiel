import ContactPage from "@/app/components/ContactComponents/ContactPage";
import { getDictionary } from "@/lib/dictionaries";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata("en", "/contact", getDictionary("en").contact.metadata);

export default function Page() {
  return <ContactPage locale="en" />;
}
