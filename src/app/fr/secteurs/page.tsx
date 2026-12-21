import { IndustriesView, industriesMetadata } from "@/views/industries";

export const metadata = industriesMetadata("fr");

export default function Page() {
  return <IndustriesView locale="fr" />;
}
