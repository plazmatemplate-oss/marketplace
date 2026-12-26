import { Metadata } from "next";
import CategoryClientPage from "../[category]/CategoryClientPage";
import { FREE_THEMES_NOTE, getThemesHeading, getThemesMetadata } from "@/lib/seo";

export const metadata: Metadata = getThemesMetadata("e-store");

export default function EStoreDashPage() {
  return (
    <CategoryClientPage
      pageTitle={getThemesHeading("e-store")}
      pageSubtitle={FREE_THEMES_NOTE}
      fetchWithoutCategory={true}
    />
  );
}
