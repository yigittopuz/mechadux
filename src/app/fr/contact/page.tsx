import { ContactView, contactMetadata } from "@/views/contact";

export const metadata = contactMetadata("fr");

export default function Page() {
  return <ContactView locale="fr" />;
}
