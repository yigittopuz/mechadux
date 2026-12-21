import { PackagesView, packagesMetadata } from "@/views/packages";

export const metadata = packagesMetadata("it");

export default function Page() {
  return <PackagesView locale="it" />;
}
