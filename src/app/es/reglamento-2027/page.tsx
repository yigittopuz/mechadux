import { RegulationView, regulationMetadata } from "@/views/regulation";

export const metadata = regulationMetadata("es");

export default function Page() {
  return <RegulationView locale="es" />;
}
