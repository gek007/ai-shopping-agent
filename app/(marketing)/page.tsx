import { ClosingCta } from "@/components/marketing/closing-cta";
import { Demo } from "@/components/marketing/demo";
import { Faq } from "@/components/marketing/faq";
import { Hero } from "@/components/marketing/hero";
import { HowItWorks } from "@/components/marketing/how-it-works";
import { Pricing } from "@/components/marketing/pricing";
import { Rules } from "@/components/marketing/rules";
import { TodayAndNext } from "@/components/marketing/today-and-next";

export default function LandingPage() {
  return (
    <>
      <Hero />
      <Demo />
      <HowItWorks />
      <TodayAndNext />
      <Rules />
      <Pricing />
      <Faq />
      <ClosingCta />
    </>
  );
}
