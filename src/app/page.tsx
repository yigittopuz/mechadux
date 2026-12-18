import { Hero } from "@/components/hero/hero";
import { Compliance } from "@/components/sections/compliance";
import { Layers } from "@/components/sections/layers/layers";
import { Navbar } from "@/components/site/navbar";
import { UrgencyBar } from "@/components/site/urgency-bar";

export default function Page() {
  return (
    <>
      <UrgencyBar />
      <Navbar />
      <main>
        <Hero />
        <Compliance />
        <Layers />
      </main>
    </>
  );
}
