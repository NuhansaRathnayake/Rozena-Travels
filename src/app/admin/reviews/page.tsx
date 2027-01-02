import type { Metadata } from "next";
import AdminReviews from "@/components/AdminReviews";

export const metadata: Metadata = {
  title: "Review moderation | Rozena Travels",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <AdminReviews />;
}
