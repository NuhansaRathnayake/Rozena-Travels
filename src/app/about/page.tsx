import type { Metadata } from "next";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AboutPage from "@/components/AboutPage";

export const metadata: Metadata = {
  title: "About Us | Rozena Travels",
  description:
    "Meet Rozena Travels: local guides and storytellers in Kandy crafting tailor-made tours and family day trips across Sri Lanka.",
};

export default function Page() {
  return (
    <SmoothScroll>
      <Navbar />
      <main>
        <AboutPage />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
