import { IndustriesView, industriesMetadata } from "@/views/industries";

export const metadata = industriesMetadata("de");

export default function Page() {
  return <IndustriesView locale="de" />;
}
