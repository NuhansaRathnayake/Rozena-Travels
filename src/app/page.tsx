import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Packages from "@/components/Packages";
import Destinations from "@/components/Destinations";
import Journey from "@/components/Journey";
import Reels from "@/components/Reels";
import Reviews from "@/components/Reviews";
import Plan from "@/components/Plan";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <SmoothScroll>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Packages />
        <Destinations />
        <Journey />
        <Reels />
        <Reviews />
        <Plan />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
