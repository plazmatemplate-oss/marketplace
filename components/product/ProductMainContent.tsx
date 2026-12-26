"use client";

import { useState } from "react";
import { ExternalLink, Pencil, Star } from "lucide-react";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { MOCK_PRODUCT_DETAIL } from "@/lib/data";
import type { Product } from "@/types/api";
import { getImageUrl } from "@/lib/utils";
import { HTMLViewer } from "../common/HTMLView";
import { useProductReviews } from "@/hooks/useProducts";
import { isThemeProduct } from "@/lib/coupons";

const ReviewDialog = dynamic(() => import("./ReviewDialog"), { ssr: false });

const PRODUCT_FEATURES = [
  { img: "/images/features/google-fonts.png", title: "Google Fonts", desc: "Layouts use Google Fonts, so your text looks good and loads quickly." },
  { img: "/images/features/psd-files.png", title: "PSD Files Included", desc: "We provide organized, layered PSD files for all layouts if you want to edit the design in Photoshop." },
  { img: "/images/features/rtl-support.png", title: "RTL Support", desc: "The theme supports right-to-left languages, so your store can serve readers around the world." },
  { img: "/images/features/multi-store.png", title: "Multi Store Ready", desc: "Works with the PrestaShop multistore feature, so you can manage several stores from one admin panel." },
  { img: "/images/features/multi-language.png", title: "Multi Language", desc: "Compatible with the languages and currencies PrestaShop provides, which helps you sell worldwide." },
  { img: "/images/features/child-theme.png", title: "Child Theme Support", desc: "Keep your changes in a child theme, so it is easier to update the theme and add your own code." },
  { img: "/images/features/responsive-design.png", title: "100% Responsive Design", desc: "The theme is fully responsive and tested on iOS, Android and Windows devices." },
  { img: "/images/features/seo-optimization.png", title: "SEO Optimization", desc: "An SEO-friendly structure helps people find your store when they search for your products." },
  { img: "/images/features/ajax-cart.png", title: "Ajax Cart", desc: "Customers can add and remove products from the cart on any page without reloading." },
  { img: "/images/features/ajax-quickview.png", title: "Ajax Quickview", desc: "Customers can see product details in a popup from any product list page." },
  { img: "/images/features/ajax-wishlist-compare.png", title: "Ajax Wishlist & Compare", desc: "Customers can save products to a wishlist and compare the features of different products." },
  { img: "/images/features/ajax-product-filter.png", title: "Ajax Product Filter", desc: "Customers can filter products on category pages by different criteria without reloading the page." },
  { img: "/images/features/cms.png", title: "Content Management System", desc: "Create, manage and publish your store's pages with the PrestaShop content management system." },
  { img: "/images/features/product-comments.png", title: "Product Comment Module", desc: "Shows the reviews your customers write about your products." },
  { img: "/images/features/blog.png", title: "Blog Module", desc: "Includes a blog module, so you can publish posts for your store." },
  { img: "/images/features/countdown-timer.png", title: "Countdown Timer", desc: "Set a discount for a limited time and show a countdown on the product offer." },
  { img: "/images/features/product-tabs.png", title: "Product Tabs", desc: "Shows the product description and features in separate tabs on the product page." },
  { img: "/images/features/product-zoom.png", title: "Product Zoom", desc: "Customers can zoom in on product images to see the details." },
  { img: "/images/features/lazy-load.png", title: "Lazy Load", desc: "Images load only when they are needed, which makes your store faster." },
  { img: "/images/features/cms-banner.png", title: "Custom CMS Banner", desc: "Show your content and offers with custom banners." },
  { img: "/images/features/product-grid-list.png", title: "Product Grid/List", desc: "Customers can switch between grid and list view on product pages." },
  { img: "/images/features/online-chat.png", title: "Online Chat", desc: "Chat live with visitors while they browse your store." },
  { img: "/images/features/newsletter-popup.png", title: "Newsletter Popup", desc: "Collect newsletter subscribers with a popup, and offer them a discount on their next purchase." },
  { img: "/images/features/eu-cookie-law.png", title: "EU Cookie Law", desc: "Tell visitors that your store uses cookies with a clear notice at the bottom of the page." }
];

export default function ProductMainContent({
  activeTab,
  product,
}: Readonly<{
  activeTab: string;
  product?: Product;
}>) {
  const images = (product?.images && product.images.length > 0) ? product.images : MOCK_PRODUCT_DETAIL.images;
  const [selectedImg, setSelectedImg] = useState(images[0]);
  const activeImgUrl = getImageUrl(selectedImg || images[0]);

  const liveDemoUrl = product?.demoUrl || MOCK_PRODUCT_DETAIL.liveDemoUrl;

  // Fetch reviews using API endpoint /products/{id}/reviews
  const { data: apiReviewsData } = useProductReviews(product?._id || "");

  const apiReviews = apiReviewsData?.reviews && apiReviewsData.reviews.length > 0
    ? apiReviewsData.reviews.map((r, idx) => ({
        id: r._id || r.id || idx,
        author: r.author || (typeof r.user === "object" ? r.user?.name : r.user) || "Anonymous",
        rating: r.rating || 5,
        date: r.createdAt ? new Date(r.createdAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) : (r.date || "Recently"),
        content: r.comment || r.content || "",
      }))
    : null;

  const reviewsList = apiReviews;

  const [showAllFeatures, setShowAllFeatures] = useState(false);
  const displayedFeatures = showAllFeatures
    ? PRODUCT_FEATURES
    : PRODUCT_FEATURES.slice(0, 12);

  const isHtmlDescription = typeof product?.description === "string" && product.description.trim().startsWith("<");

  return (
    <div className="bg-white">
      {activeTab === "description" && (
        <div className="flex flex-col gap-10">
          <div className="flex flex-col">
            <div className="flex justify-end mb-3">
              <Link
                href={liveDemoUrl}
                target="_blank"
                className="flex items-center gap-2 rounded-md bg-theme-dark-blue px-5 py-2.5 text-[13px] font-bold text-white shadow-sm transition-colors hover:bg-theme-dark-blue-hover"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Live Demo</span>
              </Link>
            </div>

            <div className="relative aspect-4/3 w-full overflow-hidden rounded-lg border border-theme-gray-100 bg-theme-gray-50 sm:aspect-video mb-4">
              <Image
                src={activeImgUrl}
                alt={product?.title || "Product Image"}
                fill
                unoptimized
                className="absolute inset-0 h-full w-full object-contain"
                // onError={(e) => {
                //   e.currentTarget.src = "https://via.placeholder.com/600x400?text=No+image+available";
                // }}
              />
            </div>

            {images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {images.map((img, idx) => {
                  const thumbUrl = getImageUrl(img);
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedImg(img)}
                      className={`relative w-20 h-16 rounded border overflow-hidden shrink-0 cursor-pointer ${
                        selectedImg === img ? "border-primary ring-2 ring-primary/20" : "border-theme-gray-200"
                      }`}
                    >
                      <Image
                        src={thumbUrl}
                        alt={`Thumbnail ${idx + 1}`}
                        fill
                        unoptimized
                        className="object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div>
            {product?.description ? (
              isHtmlDescription ? (
                // <div
                //   className="prose max-w-none text-[14px] leading-relaxed text-theme-gray-600 mb-8 "
                //   dangerouslySetInnerHTML={{ __html: product.description }}
                // />
            <HTMLViewer content={product.description} />

              ) : (
                <div className="mb-8 text-[14px] leading-relaxed text-theme-gray-600 whitespace-pre-line">
                  {product.description}
                </div>
              )
            ) : (
              <>
                <h2 className="mb-4 text-[20px] font-bold text-theme-gray-900">
                  {MOCK_PRODUCT_DETAIL.description.heading}
                </h2>
                {MOCK_PRODUCT_DETAIL.description.paragraphs.map((p, idx) => (
                  <p key={idx} className="mb-4 text-[14px] leading-relaxed text-theme-gray-600">
                    {p}
                  </p>
                ))}
              </>
            )}

            {/* These features describe themes, not modules */}
            {isThemeProduct(product) && (
              <>
                <h3 className="mb-4 text-[18px] font-bold text-theme-gray-900">
                  Features
                </h3>

                <div className="mb-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {displayedFeatures.map((feat, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col items-center rounded-xl border border-theme-gray-200 p-6 text-center transition-shadow hover:shadow-md bg-white"
                    >
                      <Image
                        src={feat.img}
                        alt={feat.title}
                        width={80}
                        height={80}
                        unoptimized
                        className="mb-5 h-20 w-20 object-contain"
                      />
                      <h4 className="mb-2 text-[15px] font-bold text-theme-gray-700">
                        {feat.title}
                      </h4>
                      <p className="text-[13px] leading-relaxed text-theme-gray-500 line-clamp-3">
                        {feat.desc}
                      </p>
                    </div>
                  ))}
                </div>

                {PRODUCT_FEATURES.length > 12 && (
                  <div className="mb-12 flex justify-center">
                    <button
                      type="button"
                      onClick={() => setShowAllFeatures(!showAllFeatures)}
                      className="rounded bg-(image:--theme-background-gradiant) px-6 py-2.5 text-[14px] font-bold text-white shadow-sm transition-opacity hover:opacity-90 cursor-pointer"
                    >
                      {showAllFeatures ? "View Less" : "View More"}
                    </button>
                  </div>
                )}
              </>
            )}

            <Card className="p-6 md:p-8">
              {reviewsList && reviewsList.length > 0 && (
                <div className="flex flex-col">
                  <div className="mb-6 flex items-center gap-4 border-b border-theme-gray-200 pb-6">
                    <div className="text-[56px] font-semibold text-theme-gray-700 leading-none">
                      {Number((reviewsList.reduce((acc, curr) => acc + curr.rating, 0) / reviewsList.length).toFixed(1))}
                    </div>
                    <div className="flex flex-col gap-1 mt-1">
                      <div className="flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => {
                          const avg = reviewsList.reduce((acc, curr) => acc + curr.rating, 0) / reviewsList.length;
                          return (
                            <Star 
                              key={i} 
                              className={`h-4 w-4 ${i < Math.round(avg) ? 'fill-accent text-accent' : 'text-theme-gray-300'}`} 
                            />
                          );
                        })}
                      </div>
                      <div className="text-[13px] text-theme-gray-600">Average of <span className="font-semibold">{reviewsList.length}</span> reviews</div>
                    </div>
                  </div>

                  <div className="flex flex-col mb-8">
                    {reviewsList.map((review) => (
                      <div key={review.id} className="flex flex-col border-b border-theme-gray-200 py-6 first:pt-0 last:border-0 last:pb-0">
                        <span className="font-bold text-theme-gray-800 mb-2">{review.author}</span>
                        <div className="flex gap-0.5 mb-2">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star 
                              key={i} 
                              className={`h-4 w-4 ${i < review.rating ? 'fill-accent text-accent' : 'text-theme-gray-300'}`} 
                            />
                          ))}
                        </div>
                        <div className="text-[13px] text-theme-gray-500 mb-3">
                          {review.date}
                        </div>
                        <p className="text-[14px] leading-relaxed text-theme-gray-500">
                          {review.content}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center">
                <ReviewDialog 
                  productId={product?._id}
                  productTitle={product?.title}
                  productImage={images[0]}
                  customTrigger={
                    <div className="flex items-center gap-2 rounded bg-theme-dark-blue px-4 py-2.5 font-semibold text-white shadow-sm transition-colors hover:bg-theme-dark-blue-hover cursor-pointer">
                      <Pencil className="h-3 w-3 fill-white" />
                      <span className="text-[11px] uppercase tracking-wide">
                        {reviewsList && reviewsList.length > 0 
                          ? "Write your review" 
                          : "Be the first to write your review!"}
                      </span>
                    </div>
                  }
                />
              </div>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
