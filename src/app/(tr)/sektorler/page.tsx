import { IndustriesView, industriesMetadata } from "@/views/industries";

export const metadata = industriesMetadata("tr");

export default function Page() {
  return <IndustriesView locale="tr" />;
}
