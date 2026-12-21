import { ContactView, contactMetadata } from "@/views/contact";

export const metadata = contactMetadata("it");

export default function Page() {
  return <ContactView locale="it" />;
}
