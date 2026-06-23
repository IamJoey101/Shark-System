import Image from "next/image";
import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import Features from "@/components/sections/Features";
import Services from "@/components/sections/Services";
import Pricing from "@/components/sections/Pricing";
import Company from "@/components/sections/Company";
import Resources from "@/components/sections/Resources";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

// Static imports for images
import blurImg from "@/../public/blur.png";

export default function Home() {
  const blurPositions = [
    { x: -73, y: 523 },
    { x: 2510.63, y: 2244.81 },
    { x: 946, y: 523 },
    { x: 974, y: 1357 },
    { x: -77, y: 1681 },
    { x: 2632, y: 4129 },
    { x: 1005, y: 2716 },
    { x: 2188, y: 4808 },
    { x: -81, y: 3576 },
    { x: 969, y: 4173 },
  ];

  return (
    <>
      <Navbar />
      <main style={{ minHeight: "100vh", position: "relative", overflowX: "hidden", width: "100%" }}>
        {/* Absolute Background Blur Images */}
        {blurPositions.map((pos, idx) => (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: `${pos.x}px`,
              top: `${pos.y}px`,
              pointerEvents: "none",
              zIndex: 0,
            }}
          >
            <Image src={blurImg} alt="" />
          </div>
        ))}
        
        {/* Main Content Sections */}
        <div style={{ position: "relative", zIndex: 1 }}>
          <Hero />
          <Company />
          <Features />
          <Services />
          <Pricing />
          <Resources />
          <Testimonials />
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  );
}
