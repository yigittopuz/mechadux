import { PartnersView, partnersMetadata } from "@/views/partners";

export const metadata = partnersMetadata("fr");

export default function Page() {
  return <PartnersView locale="fr" />;
}
