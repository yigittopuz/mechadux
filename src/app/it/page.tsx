import { HomeView, homeMetadata } from "@/views/home";

export const metadata = homeMetadata("it");

export default function Page() {
  return <HomeView locale="it" />;
}
