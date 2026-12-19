import { Hero } from "@/components/hero/hero";
import { Closing } from "@/components/sections/closing";
import { Compliance } from "@/components/sections/compliance";
import { Layers } from "@/components/sections/layers/layers";
import { Packages } from "@/components/sections/packages";
import { Sectors } from "@/components/sections/sectors";
import { Trust } from "@/components/sections/trust";
import { Footer } from "@/components/site/footer";
import { MobileCta } from "@/components/site/mobile-cta";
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
        <Sectors />
        <Trust />
        <Packages />
        <Closing />
      </main>
      <Footer />
      <MobileCta />
    </>
  );
}
