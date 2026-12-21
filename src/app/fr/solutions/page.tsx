import { SolutionsView, solutionsMetadata } from "@/views/solutions";

export const metadata = solutionsMetadata("fr");

export default function Page() {
  return <SolutionsView locale="fr" />;
}
