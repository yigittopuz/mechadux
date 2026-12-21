import { PackagesView, packagesMetadata } from "@/views/packages";

export const metadata = packagesMetadata("es");

export default function Page() {
  return <PackagesView locale="es" />;
}
