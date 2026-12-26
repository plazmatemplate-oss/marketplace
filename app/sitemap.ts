import { MetadataRoute } from 'next';
import { getCategoriesApi, getSubcategoriesApi } from '@/services/categoryService';
import { MODULE_CATEGORY_SLUG } from '@/lib/coupons';
import { getProductsApi } from '@/services/productService';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://plazmathemes.com';

  // Only pages people would search for: no account or checkout pages, and no second address of the same page.
  const staticPages = [
    '',
    '/about',
    '/best-sales',
    '/contact',
    '/e-store',
    '/legal-notice',
    '/megashop-themes',
    '/modules',
    '/prices-drop',
    '/privacy-policy',
    '/secure-payment',
    '/termsandconditions',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  // Dynamic Category & Subcategory Pages
  const categorySlugs = new Set<string>();

  try {
    const [apiCategories, apiSubcategories] = await Promise.all([
      getCategoriesApi(),
      getSubcategoriesApi(),
    ]);

    if (Array.isArray(apiCategories)) {
      apiCategories.forEach((cat) => {
        if (cat.slug) categorySlugs.add(cat.slug);
      });
    }

    if (Array.isArray(apiSubcategories)) {
      apiSubcategories.forEach((sub) => {
        if (sub.slug) categorySlugs.add(sub.slug);
      });
    }
  } catch (err) {
    console.error("Failed to fetch dynamic categories for sitemap:", err);
  }

  // Listed above as /megashop-themes and /modules.
  categorySlugs.delete('megashop-themes');
  categorySlugs.delete(MODULE_CATEGORY_SLUG);

  const categoryPages = Array.from(categorySlugs).map((slug) => ({
    url: `${baseUrl}/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'daily' as const,
    priority: 0.9,
  }));

  // Dynamic Product Pages
  const productMap = new Map<string, { slug: string; updatedAt?: string }>();

  try {
    const apiProducts = await getProductsApi({ pageSize: 1000, pageNumber: 1 });
    if (Array.isArray(apiProducts)) {
      apiProducts.forEach((product) => {
        const slugVal = product.slug || product._id;
        if (slugVal) {
          productMap.set(String(slugVal), {
            slug: String(slugVal),
            updatedAt: product.updatedAt,
          });
        }
      });
    }
  } catch (err) {
    console.error("Failed to fetch dynamic products for sitemap:", err);
  }

  const productPages = Array.from(productMap.values()).map((product) => ({
    url: `${baseUrl}/product/${product.slug}`,
    lastModified: product.updatedAt ? new Date(product.updatedAt) : new Date(),
    changeFrequency: 'daily' as const,
    priority: 0.7,
  }));

  return [...staticPages, ...categoryPages, ...productPages];
}
