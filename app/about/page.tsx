import SectionTitle from '@/components/common/SectionTitle';
import { FEATURED_COUPON } from '@/lib/coupons';
import { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: "About Us | Plazma Themes",
  description: "Plazma Themes is a marketplace for responsive PrestaShop themes, templates and modules for fashion, food, furniture, electronics and other online stores.",
  keywords: ["about Plazma Themes", "PrestaShop themes marketplace", "PrestaShop templates", "PrestaShop modules"],
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="bg-white">

      <section
        className="relative w-full overflow-hidden flex items-center justify-center bg-cover bg-center bg-no-repeat section-padding"
        style={{ backgroundImage: 'url("/images/about-bg.png")' }}
      >
        <div className="absolute inset-0 bg-white/20 -z-10"></div>

        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto text-center bg-white/40 backdrop-blur-md rounded-2xl p-6 sm:p-8 lg:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/60">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-theme-gray-800 mb-6 tracking-tight">
              PrestaShop Themes & Modules for Every Online Store
            </h1>
            <p className="text-[15px] md:text-[16px] text-theme-gray-600 leading-relaxed max-w-3xl mx-auto">
              <span className="font-semibold text-primary">Plazma Themes</span> is a marketplace for PrestaShop themes, templates and modules. We offer ready-made designs for fashion, electronics, furniture, food, beauty, jewelry, automotive and many other businesses, so you can start selling with a professional design.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

            <div className="relative lg:sticky lg:top-32 self-start">
              <Image
                src="/images/about/about.png"
                alt="About Plazma Themes"
                width={800}
                height={600}
                className="w-full h-auto object-contain rounded-xl"
              />
            </div>

            <div className="flex flex-col gap-6 lg:pr-8">
              <SectionTitle
                preTitle="About Plazma Themes"
                title="Ready-Made Designs for Your PrestaShop Store"
                align="left"
              />
              <p className="text-[15px] text-theme-gray-600 leading-relaxed">
                <span className="font-semibold text-primary">Plazma Themes</span> helps store owners and developers build better PrestaShop stores. Choose a theme made for your industry, preview its live demo and customize it to match your brand.
              </p>

              <div className="flex flex-col gap-4 mt-2">
                <h3 className="text-[17px] font-bold text-theme-gray-800">What We Offer:</h3>

                <div className="flex items-start gap-4">
                  <div className="w-2.5 h-2.5 mt-1.5 bg-primary rotate-45 shrink-0"></div>
                  <p className="text-[15px] text-theme-gray-600 leading-relaxed"><span className="font-semibold text-theme-gray-800">PrestaShop Themes:</span> 249+ responsive designs for fashion, food, furniture, electronics, beauty and more.</p>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-2.5 h-2.5 mt-1.5 bg-primary rotate-45 shrink-0"></div>
                  <p className="text-[15px] text-theme-gray-600 leading-relaxed"><span className="font-semibold text-theme-gray-800">PrestaShop Modules:</span> Add features to your store, such as Ajax search and category product sliders.</p>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-2.5 h-2.5 mt-1.5 bg-primary rotate-45 shrink-0"></div>
                  <p className="text-[15px] text-theme-gray-600 leading-relaxed"><span className="font-semibold text-theme-gray-800">Live Demos:</span> See how a theme looks and works before you order it.</p>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="text-[17px] font-bold text-theme-gray-800 mb-3">What Drives Us</h3>
                <p className="text-[15px] text-theme-gray-600 leading-relaxed">
                  A good design should not be the hard part of opening an online store. We make PrestaShop themes that look professional from the first day, so you can spend your time on your products and customers.
                </p>
              </div>

              <div className="flex flex-col gap-4 mt-6">
                <h3 className="text-[17px] font-bold text-theme-gray-800">Why Plazma Themes?</h3>

                <div className="flex items-start gap-4">
                  <div className="w-2.5 h-2.5 mt-1.5 bg-primary rotate-45 shrink-0"></div>
                  <p className="text-[15px] text-theme-gray-600 leading-relaxed"><span className="font-semibold text-theme-gray-800">Easy to Browse:</span> Themes are grouped by industry, so you can quickly find a design that fits your store.</p>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-2.5 h-2.5 mt-1.5 bg-primary rotate-45 shrink-0"></div>
                  <p className="text-[15px] text-theme-gray-600 leading-relaxed"><span className="font-semibold text-theme-gray-800">Free Themes:</span> Get any theme 100% free with coupon code {FEATURED_COUPON.code} at checkout.</p>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-2.5 h-2.5 mt-1.5 bg-primary rotate-45 shrink-0"></div>
                  <p className="text-[15px] text-theme-gray-600 leading-relaxed"><span className="font-semibold text-theme-gray-800">Helpful Support:</span> Contact our team if you have a question about a theme, a module or your order.</p>
                </div>
              </div>

              <p className="text-[15px] text-theme-gray-600 leading-relaxed mt-6 italic">
                Browse the collection and find the right PrestaShop theme for your store with <span className="font-semibold text-primary">Plazma Themes</span>.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container mx-auto">
          <div className="bg-theme-light-blue rounded-[40px] px-8 py-16 lg:p-20 flex flex-col gap-16 lg:gap-20 shadow-sm border border-theme-light-blue/50">

            <div className="flex flex-col md:flex-row gap-8 lg:gap-16 items-center md:items-start max-w-5xl mx-auto">
              <div className="w-32 h-32 lg:w-40 lg:h-40 shrink-0 bg-white rounded-full flex items-center justify-center shadow-sm">
                <Image src="/images/about/Support.png" alt="Support" width={80} height={80} className="w-16 h-16 lg:w-20 lg:h-20 object-contain" />
              </div>
              <div className="flex flex-col gap-4 text-center md:text-left pt-2 lg:pt-6">
                <h3 className="text-2xl lg:text-[26px] font-bold text-theme-gray-800">Support When You Need It</h3>
                <p className="text-[15px] lg:text-[16px] text-theme-gray-600 leading-relaxed">
                  Choosing or setting up a theme can raise questions. Send us a message through our contact page or by email, and our team will help you with themes, modules and orders.
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8 lg:gap-16 items-center md:items-start max-w-5xl mx-auto">
              <div className="w-32 h-32 lg:w-40 lg:h-40 shrink-0 bg-white rounded-full flex items-center justify-center shadow-sm">
                <Image src="/images/about/Customization.png" alt="Personalization" width={80} height={80} className="w-16 h-16 lg:w-20 lg:h-20 object-contain" />
              </div>
              <div className="flex flex-col gap-4 text-center md:text-left pt-2 lg:pt-6">
                <h3 className="text-2xl lg:text-[26px] font-bold text-theme-gray-800">Designs You Can Make Your Own</h3>
                <p className="text-[15px] lg:text-[16px] text-theme-gray-600 leading-relaxed">
                  Every store is different. Our PrestaShop themes let you adapt colors, fonts, banners and page layouts, so your store reflects your own brand and not a standard template.
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8 lg:gap-16 items-center md:items-start max-w-5xl mx-auto">
              <div className="w-32 h-32 lg:w-40 lg:h-40 shrink-0 bg-white rounded-full flex items-center justify-center shadow-sm">
                <Image src="/images/about/Innovation.png" alt="Innovation" width={80} height={80} className="w-16 h-16 lg:w-20 lg:h-20 object-contain" />
              </div>
              <div className="flex flex-col gap-4 text-center md:text-left pt-2 lg:pt-6">
                <h3 className="text-2xl lg:text-[26px] font-bold text-theme-gray-800">Built for Modern Online Stores</h3>
                <p className="text-[15px] lg:text-[16px] text-theme-gray-600 leading-relaxed">
                  Our themes are responsive, so your store works on phones, tablets and computers. They are made for PrestaShop 1.7 and 8.x, with features such as Ajax cart, product filters and multi-language support.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
