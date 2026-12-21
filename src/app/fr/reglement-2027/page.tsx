import { RegulationView, regulationMetadata } from "@/views/regulation";

export const metadata = regulationMetadata("fr");

export default function Page() {
  return <RegulationView locale="fr" />;
}
