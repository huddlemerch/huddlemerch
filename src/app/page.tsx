import { Nav } from "@/components/nav";
import { Garment } from "@/components/garment";
import { Hero } from "@/components/hero";
import { Features } from "@/components/features";
import { Studio } from "@/components/studio";
import { Store } from "@/components/store";
import { Faq } from "@/components/faq";
import { Closing } from "@/components/closing";
import { Footer } from "@/components/footer";
import { SIGNUPS_OPEN } from "@/data/signups";

export default function Home() {
  return (
    <>
      <Nav signups={SIGNUPS_OPEN} />
      <main id="top">
        <Garment>
          <Hero signups={SIGNUPS_OPEN} />
          <Features />
        </Garment>
        <Store />
        <Studio />
        <Faq />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
