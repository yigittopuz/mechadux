import { Hero } from "@/components/hero/hero";
import { Navbar } from "@/components/site/navbar";
import { UrgencyBar } from "@/components/site/urgency-bar";

export default function Page() {
  return (
    <>
      <UrgencyBar />
      <Navbar />
      <main>
        <Hero />
      </main>
    </>
  );
}
