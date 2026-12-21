import { PackagesView, packagesMetadata } from "@/views/packages";

export const metadata = packagesMetadata("de");

export default function Page() {
  return <PackagesView locale="de" />;
}
