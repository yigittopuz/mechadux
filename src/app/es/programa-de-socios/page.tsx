import { PartnersView, partnersMetadata } from "@/views/partners";

export const metadata = partnersMetadata("es");

export default function Page() {
  return <PartnersView locale="es" />;
}
