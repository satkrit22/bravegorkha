import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Employers } from "@/components/Employers";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { JobCategories } from "@/components/JobCategories";
import { JobSeekers } from "@/components/JobSeekers";
import { Navbar } from "@/components/Navbar";
import { Process } from "@/components/Process";
import { QuickActions } from "@/components/QuickActions";
import { StructuredData } from "@/components/StructuredData";
import { TopBar } from "@/components/TopBar";
import { WhyChoose } from "@/components/WhyChoose";

export default function HomePage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-leaf focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-white"
      >
        Skip to main content
      </a>
      <TopBar />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <JobCategories />
        <WhyChoose />
        <Process />
        <Employers />
        <JobSeekers />
        <Faq />
        <Contact />
      </main>
      <div className="pb-[4.5rem] md:pb-0">
        <Footer />
      </div>
      <QuickActions />
      <StructuredData />
    </>
  );
}
