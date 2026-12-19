import { RegulationView, regulationMetadata } from "@/views/regulation";

export const metadata = regulationMetadata("en");

export default function Page() {
  return <RegulationView locale="en" />;
}
