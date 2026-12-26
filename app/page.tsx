import { Metadata } from 'next';
import dynamic from 'next/dynamic';
import HeroSection from "@/components/sections/HeroSection";
import FeaturesBanner from "@/components/sections/FeaturesBanner";
import CouponDiscountBanner from "@/components/sections/CouponDiscountBanner";
import UltimateShowcases from "@/components/sections/UltimateShowcases";
import PromoBanner from "@/components/sections/PromoBanner";
import ProductGridSection from "@/components/common/ProductGridSection";
import { FEATURED_COUPON } from "@/lib/coupons";

const TrustedExcellence = dynamic(() => import("@/components/sections/TrustedExcellence"));
const SupportBanner = dynamic(() => import("@/components/sections/SupportBanner"));

export const metadata: Metadata = {
  title: "Free PrestaShop Themes & Templates | Plazma Themes",
  description: `Get 249+ free PrestaShop themes and templates with coupon code ${FEATURED_COUPON.code}. Responsive designs for fashion, food, furniture, electronics and more.`,
  keywords: ["free PrestaShop themes", "free PrestaShop templates", "PrestaShop themes", "PrestaShop templates", "responsive PrestaShop theme"],
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <div className="flex flex-col bg-white">
      <HeroSection />
      
      <FeaturesBanner />
      
      <CouponDiscountBanner />

      <UltimateShowcases />
      
      <PromoBanner />
      
      <ProductGridSection 
        title="Best Selling PrestaShop Themes"
        subtitle="Our most popular PrestaShop templates. Pick a responsive design, preview the live demo and get it free with our coupon code."
        rows={2}
        pageSize={16}
        categoryFilter="watch-store"
        viewMoreLink="/best-sales"
        className='pb-0'
      />
      
      <ProductGridSection 
        title="PrestaShop Modules for Your Store"
        subtitle="Add new features to your online store with modules such as Ajax search, category product sliders and custom links."
        rows={1}
        pageSize={10}
        categoryFilter="custom-modules"
        viewMoreLink='/modules'
      />
      
      <ProductGridSection 
        title="Free MegaShop PrestaShop Themes"
        subtitle="Multipurpose PrestaShop themes for large online stores with many products and categories."
        rows={1}
        pageSize={8}
        categoryFilter="megashop-themes"
        viewMoreLink='/megashop-themes'
        isPadding={false}
      />
    
      <TrustedExcellence />

      <ProductGridSection 
        title="Free Fashion & Shoes PrestaShop Themes"
        subtitle="Responsive designs for clothing, footwear, watch and accessory stores."
        rows={1}
        pageSize={8}
        categoryFilter="fashion-shoes"
        viewMoreLink="/fashion-shoes"
        isPadding={false}
      />
      
      <SupportBanner />
    </div>
  );
}
