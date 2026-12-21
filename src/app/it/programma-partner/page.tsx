import { PartnersView, partnersMetadata } from "@/views/partners";

export const metadata = partnersMetadata("it");

export default function Page() {
  return <PartnersView locale="it" />;
}
