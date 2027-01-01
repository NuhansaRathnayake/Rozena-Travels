import type { Metadata } from "next";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ActivitiesPage from "@/components/ActivitiesPage";

export const metadata: Metadata = {
  title: "Activities | Rozena Travels",
  description:
    "Twelve experiences to add to your Sri Lanka trip: wildlife safaris, cooking classes, tuk-tuk rides, the scenic train, snorkelling, whale watching, tea plantations and more.",
};

export default function Page() {
  return (
    <SmoothScroll>
      <Navbar />
      <main>
        <ActivitiesPage />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
