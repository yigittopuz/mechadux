import { CompanyView, companyMetadata } from "@/views/company";

export const metadata = companyMetadata("it");

export default function Page() {
  return <CompanyView locale="it" />;
}
