import type { Metadata } from "next";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DestinationsPage from "@/components/DestinationsPage";

export const metadata: Metadata = {
  title: "Destinations | Rozena Travels",
  description:
    "Every destination on our Sri Lanka tours, grouped into Heritage Trails, Wild Encounters, Coastal Escape, Nature's Sanctuaries, Adventure Quest and Highland Horizon.",
};

export default function Page() {
  return (
    <SmoothScroll>
      <Navbar />
      <main>
        <DestinationsPage />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
