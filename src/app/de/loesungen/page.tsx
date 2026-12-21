import { SolutionsView, solutionsMetadata } from "@/views/solutions";

export const metadata = solutionsMetadata("de");

export default function Page() {
  return <SolutionsView locale="de" />;
}
