import { PartnersView, partnersMetadata } from "@/views/partners";

export const metadata = partnersMetadata("de");

export default function Page() {
  return <PartnersView locale="de" />;
}
