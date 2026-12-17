import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { Features } from "@/components/features";
import { Studio } from "@/components/studio";
import { Store } from "@/components/store";
import { HowItWorks } from "@/components/how-it-works";
import { Faq } from "@/components/faq";
import { Closing } from "@/components/closing";
import { Footer } from "@/components/footer";
import { SIGNUPS_OPEN } from "@/data/signups";

export default function Home() {
  return (
    <>
      <Nav signups={SIGNUPS_OPEN} />
      <main id="top">
        <Hero signups={SIGNUPS_OPEN} />
        <HowItWorks />
        <Features />
        <Store />
        <Studio />
        <Faq />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
