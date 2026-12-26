import { cache } from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductClientPage from "./ProductClientPage";
import { getProductBySlugApi } from "@/services/productService";
import { getProductMetadata } from "@/lib/seo";

// Loaded on the server so the product's name and description are in the HTML search engines receive.
// Returns undefined when the API can't be reached; the browser then loads the product itself.
const loadProduct = cache(async (slug: string) => {
  try {
    return await getProductBySlugApi(slug);
  } catch (error) {
    if (error instanceof Error && error.message === "Product not found") notFound();
    return undefined;
  }
});

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = await loadProduct(slug);
  if (product) return getProductMetadata(product, slug);

  const title = slug.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
  return {
    title: `${title} | Plazma Themes`,
    description: `${title} for your PrestaShop store, from Plazma Themes.`,
    keywords: [title, "PrestaShop themes", "PrestaShop modules"],
    alternates: {
      canonical: `/product/${slug}`,
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await loadProduct(slug);
  return <ProductClientPage slug={slug} initialProduct={product} />;
}
