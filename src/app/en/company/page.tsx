import { CompanyView, companyMetadata } from "@/views/company";

export const metadata = companyMetadata("en");

export default function Page() {
  return <CompanyView locale="en" />;
}
