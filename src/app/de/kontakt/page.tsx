import { ContactView, contactMetadata } from "@/views/contact";

export const metadata = contactMetadata("de");

export default function Page() {
  return <ContactView locale="de" />;
}
