import { RegulationView, regulationMetadata } from "@/views/regulation";

export const metadata = regulationMetadata("tr");

export default function Page() {
  return <RegulationView locale="tr" />;
}
