import { PackagesView, packagesMetadata } from "@/views/packages";

export const metadata = packagesMetadata("en");

export default function Page() {
  return <PackagesView locale="en" />;
}
