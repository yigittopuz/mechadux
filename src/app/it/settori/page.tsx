import { IndustriesView, industriesMetadata } from "@/views/industries";

export const metadata = industriesMetadata("it");

export default function Page() {
  return <IndustriesView locale="it" />;
}
