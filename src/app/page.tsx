import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Packages from "@/components/Packages";
import Destinations from "@/components/Destinations";
import Activities from "@/components/Activities";
import Reviews from "@/components/Reviews";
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
        <SectionDivider from="sand" to="sand" title="Activities" />
        <Activities />
        <SectionDivider from="sand" to="sand" title="Guest Reviews" />
        <Reviews />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
