import { Metadata } from "next";
import CategoryClientPage from "../[category]/CategoryClientPage";
import { MODULES_HEADING, modulesMetadata } from "@/lib/seo";

export const metadata: Metadata = modulesMetadata;

export default function ModulesPage() {
  return <CategoryClientPage categorySlug="custom-modules" pageTitle={MODULES_HEADING} />;
}
