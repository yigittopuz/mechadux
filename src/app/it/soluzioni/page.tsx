import { SolutionsView, solutionsMetadata } from "@/views/solutions";

export const metadata = solutionsMetadata("it");

export default function Page() {
  return <SolutionsView locale="it" />;
}
