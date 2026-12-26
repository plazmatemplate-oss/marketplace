import { Metadata } from "next";
import CategoryClientPage from "../[category]/CategoryClientPage";
import { FREE_THEMES_NOTE, getThemesHeading, getThemesMetadata } from "@/lib/seo";

export const metadata: Metadata = getThemesMetadata("megashop-themes");

export default function MegaShopThemesPage() {
  return (
    <CategoryClientPage
      pageTitle={getThemesHeading("megashop-themes")}
      pageSubtitle={FREE_THEMES_NOTE}
      categorySlug="megashop-themes"
    />
  );
}
