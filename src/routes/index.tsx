import { createFileRoute } from "@tanstack/react-router";

import { About } from "@/components/site/About";
import { Contact } from "@/components/site/Contact";
import { Eligibility } from "@/components/site/Eligibility";
import { Faq } from "@/components/site/Faq";
import { FloatingActions } from "@/components/site/FloatingActions";
import { Footer } from "@/components/site/Footer";
import { Gallery } from "@/components/site/Gallery";
import { GovtIdentityBar } from "@/components/site/GovtIdentityBar";
import { Hero } from "@/components/site/Hero";
import { HowToRegister } from "@/components/site/HowToRegister";
import { ImportantDates } from "@/components/site/ImportantDates";
import { Navbar } from "@/components/site/Navbar";
import { NoticeMarquee } from "@/components/site/NoticeMarquee";
import { Prizes } from "@/components/site/Prizes";
import { RegistrationSection } from "@/components/site/RegistrationSection";
import { Subjects } from "@/components/site/Subjects";
import { Testimonials } from "@/components/site/Testimonials";
import { TopUtilityBar } from "@/components/site/TopUtilityBar";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Omniolympiad 2026-27 | National School Olympiad for Class 1 to 12" },
      {
        name: "description",
        content:
          "Register for Omniolympiad 2026-27, a national school Olympiad for Class 1 to 12 in English and Hindi medium. Fee ₹250. Last date 15 September 2026.",
      },
      {
        property: "og:title",
        content: "Omniolympiad 2026-27 | National School Olympiad",
      },
      {
        property: "og:description",
        content:
          "National-level Olympiad examination for Class 1 to 12. Prizes up to ₹31,000. Lead. Excel. Pass It On.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <TopUtilityBar />
      <GovtIdentityBar />
      <Navbar />
      <NoticeMarquee />
      <main>
        <Hero />
        <About />
        <Eligibility />
        <HowToRegister />
        <Subjects />
        <Prizes />
        <ImportantDates />
        <Testimonials />
        <Gallery />
        <Faq />
        <RegistrationSection />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
