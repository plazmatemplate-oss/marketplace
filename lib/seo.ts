import type { Metadata } from "next";
import type { Product } from "@/types/api";
import { FEATURED_COUPON, MODULE_CATEGORY_SLUG } from "@/lib/coupons";

const SITE_NAME = "Plazma Themes";

// Names that can't be worked out from the slug.
const CATEGORY_LABELS: Record<string, string> = {
  "e-store": "E-Store",
  "electronic-computers": "Electronics & Computers",
  "fashion-shoes": "Fashion & Shoes",
  "food-restaurant": "Food & Restaurant",
  "home-furniture": "Home & Furniture",
  "kids-toys": "Kids & Toys",
  "medical-themes": "Medical",
  "megashop-themes": "MegaShop",
  "beauty-health": "Beauty & Health",
  "leaf-bloom": "Leaf & Bloom",
  "art-culture": "Art & Culture",
  "sports-activities-travel": "Sports, Activities & Travel",
  "drink-tobacco": "Drink & Tobacco",
  "cars-automotive": "Cars & Automotive",
  "holidays-gifts-flowers": "Holidays, Gifts & Flowers",
  "education-books": "Education & Books",
  "jewelry-accessories": "Jewelry & Accessories",
  "animals-pets": "Animals & Pets",
  "pet-food-store-online-healthy-dog-cat-pet-nutrition": "Pet Food Store",
  "pet-shop-online-best-pet-food-toys-supplies": "Pet Shop",
};

const titleCase = (slug: string) =>
  slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

const getCategoryLabel = (slug: string) => CATEGORY_LABELS[slug.toLowerCase()] || titleCase(slug);

export const FREE_THEMES_NOTE = `Get any theme 100% free with coupon code ${FEATURED_COUPON.code} at checkout.`;

export const MODULES_HEADING = "PrestaShop Modules";

export const modulesMetadata: Metadata = {
  title: `${MODULES_HEADING} & Addons | ${SITE_NAME}`,
  description:
    "Browse PrestaShop modules and addons from Plazma Themes, including Ajax search, category product sliders and more features for your online store.",
  keywords: ["PrestaShop modules", "PrestaShop addons", "PrestaShop plugins", "modules for PrestaShop 8"],
  alternates: { canonical: "/modules" },
};

export const isModulesSlug = (slug: string) => slug === MODULE_CATEGORY_SLUG;

export const getThemesHeading = (slug: string) => `Free ${getCategoryLabel(slug)} PrestaShop Themes`;

export function getThemesMetadata(slug: string): Metadata {
  const label = getCategoryLabel(slug);
  return {
    title: `${getThemesHeading(slug)} | ${SITE_NAME}`,
    description: `Browse ${label} PrestaShop themes and templates. Responsive designs for your online store, free with coupon code ${FEATURED_COUPON.code}.`,
    keywords: [
      `free ${label} PrestaShop themes`,
      `${label} PrestaShop templates`,
      "free PrestaShop themes",
      "responsive PrestaShop theme",
    ],
    alternates: { canonical: `/${slug}` },
  };
}

const MAX_NAME_LENGTH = 45;
const MAX_DESCRIPTION_LENGTH = 155;

const truncate = (text: string, max: number) =>
  text.length <= max ? text : `${text.slice(0, max - 1).replace(/\s+\S*$/, "")}…`;

const htmlToText = (html: string) =>
  html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&(#39|rsquo|lsquo);/g, "'")
    .replace(/\s+/g, " ")
    .trim();

export function getProductMetadata(product: Product, slug: string): Metadata {
  const isModule = typeof product.category === "object" && isModulesSlug(product.category?.slug ?? "");
  // Long names keep only the part before the tagline: "Name: tagline" or "Name - tagline".
  const name =
    product.title.length <= MAX_NAME_LENGTH ? product.title : product.title.split(/:\s|\s?[-–|]\s/)[0].trim();

  // The first paragraph describes the product; the text before it repeats the title.
  const firstParagraph = product.description?.match(/<p[^>]*>([\s\S]*?)<\/p>/i)?.[1];
  const about = htmlToText(firstParagraph || product.description || "");
  const intro = isModule ? "" : `Free PrestaShop theme with coupon code ${FEATURED_COUPON.code}. `;

  return {
    title: `${name} – ${isModule ? "PrestaShop Module" : "Free PrestaShop Theme"}`,
    description: truncate(`${intro}${about || `${name} for your PrestaShop store.`}`, MAX_DESCRIPTION_LENGTH),
    keywords: isModule
      ? [name, `${name} PrestaShop module`, "PrestaShop modules", "PrestaShop addons"]
      : [name, `${name} PrestaShop theme`, "free PrestaShop theme", "PrestaShop template"],
    alternates: { canonical: `/product/${slug}` },
  };
}
