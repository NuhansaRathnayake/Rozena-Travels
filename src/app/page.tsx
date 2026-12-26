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
import { RouteDivider, SkylineDivider, HillsDivider, FilmDivider, WaveDivider } from "@/components/Dividers";

export default function Home() {
  return (
    <SmoothScroll>
      <Navbar />
      <main>
        <Hero />
        <About />
        <RouteDivider />
        <Packages />
        <SkylineDivider />
        <Destinations />
        <HillsDivider />
        <Journey />
        <FilmDivider />
        <Reels />
        <WaveDivider />
        <Reviews />
        <Plan />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
