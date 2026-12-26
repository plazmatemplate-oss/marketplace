import { Metadata } from "next";
import CategoryClientPage from "../[category]/CategoryClientPage";
import { FREE_THEMES_NOTE, getThemesHeading, getThemesMetadata } from "@/lib/seo";

// Same page as /e-store, which is the one search engines should list.
export const metadata: Metadata = getThemesMetadata("e-store");

export default function EStorePage() {
  return (
    <CategoryClientPage
      pageTitle={getThemesHeading("e-store")}
      pageSubtitle={FREE_THEMES_NOTE}
      fetchWithoutCategory={true}
    />
  );
}
