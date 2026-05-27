import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import Features from "@/components/sections/Features";
import Services from "@/components/sections/Services";
import Stats from "@/components/sections/Stats";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import FooterCta from "@/components/sections/FooterCta";
import WhatsappButton from "@/components/ui/WhatsappButton";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Services />
        <Stats />
        <About />
        <Contact />
      </main>
      <FooterCta />
      <WhatsappButton />
    </>
  );
}
