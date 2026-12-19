import { PartnersView, partnersMetadata } from "@/views/partners";

export const metadata = partnersMetadata("tr");

export default function Page() {
  return <PartnersView locale="tr" />;
}
