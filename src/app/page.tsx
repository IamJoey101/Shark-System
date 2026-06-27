import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import Company from "@/components/sections/Company";
import Features from "@/components/sections/Features";
import Services from "@/components/sections/Services";
import Pricing from "@/components/sections/Pricing";
import Resources from "@/components/sections/Resources";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Company />
        <Features />
        <Services />
        <Pricing />
        <Resources />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
