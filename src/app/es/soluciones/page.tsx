import { SolutionsView, solutionsMetadata } from "@/views/solutions";

export const metadata = solutionsMetadata("es");

export default function Page() {
  return <SolutionsView locale="es" />;
}
