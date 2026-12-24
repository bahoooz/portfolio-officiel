import ProjectPage, {
  projectMetadata,
  type ProjectPageProps,
  projectStaticParams,
} from "@/app/components/PortfolioComponents/ProjectPage";

export const generateStaticParams = projectStaticParams;

export function generateMetadata(props: ProjectPageProps) {
  return projectMetadata("en", props);
}

export default function Page(props: ProjectPageProps) {
  return <ProjectPage locale="en" {...props} />;
}
