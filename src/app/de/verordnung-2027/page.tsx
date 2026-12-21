import { RegulationView, regulationMetadata } from "@/views/regulation";

export const metadata = regulationMetadata("de");

export default function Page() {
  return <RegulationView locale="de" />;
}
