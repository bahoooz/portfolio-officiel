import HomePage from "@/app/components/HomeComponents/HomePage";
import { getDictionary } from "@/lib/dictionaries";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata("en", "/", getDictionary("en").home.metadata);

export default function Page() {
  return <HomePage locale="en" />;
}
