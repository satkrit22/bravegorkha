import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Employers } from "@/components/Employers";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { JobCategories } from "@/components/JobCategories";
import { JobSeekers } from "@/components/JobSeekers";
import { Navbar } from "@/components/Navbar";
import { Process } from "@/components/Process";
import { StructuredData } from "@/components/StructuredData";
import { TopBar } from "@/components/TopBar";
import { WhyChoose } from "@/components/WhyChoose";

export default function HomePage() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main>
        <Hero />
        <About />
        <JobCategories />
        <WhyChoose />
        <Process />
        <Employers />
        <JobSeekers />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <StructuredData />
    </>
  );
}
