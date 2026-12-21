import { RegulationView, regulationMetadata } from "@/views/regulation";

export const metadata = regulationMetadata("it");

export default function Page() {
  return <RegulationView locale="it" />;
}
