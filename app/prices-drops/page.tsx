import { Metadata } from "next";
import PricesDropClientPage from "../prices-drop/PricesDropClientPage";

export const metadata: Metadata = {
  title: "All PrestaShop Themes & Modules | Plazma Themes",
  description: "Browse all PrestaShop themes, templates and modules from Plazma Themes, with live demos and responsive designs.",
  keywords: ["PrestaShop themes", "PrestaShop templates", "PrestaShop modules", "PrestaShop themes and modules"],
  alternates: {
    // Same page as /prices-drop, which is the one search engines should list.
    canonical: "/prices-drop",
  },
};

export default function PricesDropsPage() {
  return <PricesDropClientPage />;
}
