import { Metadata } from "next";
import PricesDropClientPage from "./PricesDropClientPage";

export const metadata: Metadata = {
  title: "All PrestaShop Themes & Modules | Plazma Themes",
  description: "Browse all PrestaShop themes, templates and modules from Plazma Themes, with live demos and responsive designs.",
  keywords: ["PrestaShop themes", "PrestaShop templates", "PrestaShop modules", "PrestaShop themes and modules"],
  alternates: {
    canonical: "/prices-drop",
  },
};

export default function PricesDropPage() {
  return <PricesDropClientPage />;
}
