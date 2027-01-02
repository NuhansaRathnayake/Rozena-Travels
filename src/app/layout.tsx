import type { Metadata, Viewport } from "next";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/fraunces/wght-italic.css";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
import { PlanProvider } from "@/components/PlanModal";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export const metadata: Metadata = {
  title: "Rozena Travels | Explore Sri Lanka, Create Unforgettable Memories",
  description:
    "Tailor-made tours, day trips and family-friendly journeys across Sri Lanka, led by local guides from Kandy.",
  openGraph: {
    title: "Rozena Travels",
    description: "Explore Sri Lanka, Create Unforgettable Memories",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#061733",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <PlanProvider>
          {children}
          <WhatsAppFloat />
        </PlanProvider>
      </body>
    </html>
  );
}
