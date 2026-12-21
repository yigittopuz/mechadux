import { IndustriesView, industriesMetadata } from "@/views/industries";

export const metadata = industriesMetadata("es");

export default function Page() {
  return <IndustriesView locale="es" />;
}
