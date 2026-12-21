import { CompanyView, companyMetadata } from "@/views/company";

export const metadata = companyMetadata("es");

export default function Page() {
  return <CompanyView locale="es" />;
}
