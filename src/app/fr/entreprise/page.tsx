import { CompanyView, companyMetadata } from "@/views/company";

export const metadata = companyMetadata("fr");

export default function Page() {
  return <CompanyView locale="fr" />;
}
