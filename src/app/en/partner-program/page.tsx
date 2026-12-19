import { PartnersView, partnersMetadata } from "@/views/partners";

export const metadata = partnersMetadata("en");

export default function Page() {
  return <PartnersView locale="en" />;
}
