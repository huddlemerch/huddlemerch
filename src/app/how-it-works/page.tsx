import type { Metadata } from "next";
import { Closing } from "@/components/closing";
import { Footer } from "@/components/footer";
import { HowItWorks } from "@/components/how-it-works";
import { Nav } from "@/components/nav";
import { SIGNUPS_OPEN } from "@/data/signups";

export const metadata: Metadata = {
  title: "How it works | Huddle Merch",
  description: "One quote, everyone’s approval, delivery, and a store of your own. See how an order works with Huddle Merch.",
};

export default function HowItWorksPage() {
  return (
    <>
      <Nav signups={SIGNUPS_OPEN} />
      <main>
        <HowItWorks />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
