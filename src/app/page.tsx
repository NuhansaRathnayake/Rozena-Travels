import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Packages from "@/components/Packages";
import Destinations from "@/components/Destinations";
import Journey from "@/components/Journey";
import Reels from "@/components/Reels";
import Reviews from "@/components/Reviews";
import Plan from "@/components/Plan";
import Footer from "@/components/Footer";
import SectionDivider from "@/components/Dividers";

export default function Home() {
  return (
    <SmoothScroll>
      <Navbar />
      <main>
        <Hero />
        <About />
        <SectionDivider from="white" to="white" title="Tour Packages" />
        <Packages />
        <SectionDivider from="white" to="sand" title="Destinations" />
        <Destinations />
        <SectionDivider from="sand" to="navy900" title="The Journey" />
        <Journey />
        <SectionDivider from="navy900" to="navy950" title="Reels" />
        <Reels />
        <SectionDivider from="navy950" to="sand" title="Guest Reviews" />
        <Reviews />
        <Plan />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
