import { PackagesView, packagesMetadata } from "@/views/packages";

export const metadata = packagesMetadata("fr");

export default function Page() {
  return <PackagesView locale="fr" />;
}
