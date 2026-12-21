import { CompanyView, companyMetadata } from "@/views/company";

export const metadata = companyMetadata("de");

export default function Page() {
  return <CompanyView locale="de" />;
}
