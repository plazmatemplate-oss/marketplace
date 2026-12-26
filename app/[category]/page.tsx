import { Metadata } from "next";
import CategoryClientPage from "./CategoryClientPage";
import {
  FREE_THEMES_NOTE,
  MODULES_HEADING,
  getThemesHeading,
  getThemesMetadata,
  isModulesSlug,
  modulesMetadata,
} from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  return isModulesSlug(category) ? modulesMetadata : getThemesMetadata(category);
}

export default async function CategoryPage({ params }: Readonly<{ params: Promise<{ category: string }> }>) {
  const { category } = await params;
  const isModules = isModulesSlug(category);
  return (
    <CategoryClientPage
      categorySlug={category}
      pageTitle={isModules ? MODULES_HEADING : getThemesHeading(category)}
      pageSubtitle={isModules ? undefined : FREE_THEMES_NOTE}
    />
  );
}
