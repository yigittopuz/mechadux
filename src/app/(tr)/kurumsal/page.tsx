import { CompanyView, companyMetadata } from "@/views/company";

export const metadata = companyMetadata("tr");

export default function Page() {
  return <CompanyView locale="tr" />;
}
