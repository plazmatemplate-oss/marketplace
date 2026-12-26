import { Metadata } from "next";
import BestSalesClientPage from "./BestSalesClientPage";

export const metadata: Metadata = {
  title: "Best Selling PrestaShop Themes & Templates | Plazma Themes",
  description: "Browse best selling PrestaShop themes, templates and modules from Plazma Themes, with responsive designs for every kind of online store.",
  keywords: ["best selling PrestaShop themes", "popular PrestaShop templates", "best PrestaShop themes", "PrestaShop modules"],
  alternates: {
    canonical: "/best-sales",
  },
};

export default function BestSalesPage() {
  return <BestSalesClientPage />;
}
