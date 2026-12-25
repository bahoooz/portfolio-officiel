import PortfolioPage from "@/app/components/PortfolioComponents/PortfolioPage";
import { getDictionary } from "@/lib/dictionaries";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata("fr", "/portfolio", getDictionary("fr").portfolio.metadata);

export default function Page() {
  return <PortfolioPage locale="fr" />;
}
