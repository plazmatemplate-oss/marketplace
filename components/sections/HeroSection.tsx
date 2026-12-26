import { FEATURED_COUPON } from "@/lib/coupons";

export default function HeroSection() {
  return (
    <section 
      className="relative w-full py-24 md:py-36 flex flex-col items-center justify-center text-center px-4 bg-cover bg-center bg-no-repeat bg-[url('/images/home/home-banner-small.jpg')] min-[575px]:bg-[url('/images/home/home-banner.png')] bg-cover bg-center bg-no-repeat "
    >
      <h1 className="text-[32px] md:text-5xl lg:text-[54px] font-bold tracking-tight text-theme-gray-800 mb-4 w-full leading-tight flex flex-col items-center">
        <span>249+ Free PrestaShop Themes</span>{" "}
        <span className="text-transparent bg-clip-text bg-(image:--theme-background-gradiant) mt-2 inline-block whitespace-normal md:whitespace-nowrap drop-shadow-sm">
          & Templates for Your Online Store
        </span>
      </h1>
      
      <p className="text-theme-gray-600 mt-4 mb-8 max-w-2xl mx-auto text-base md:text-lg font-medium">
        Responsive PrestaShop themes for PrestaShop 1.7 & 8.X
        <span className="block mt-2">
          Get any theme 100% free with coupon code{" "}
          <strong className="font-bold text-theme-dark-blue">{FEATURED_COUPON.code}</strong>
        </span>
      </p>

      <button type="button" className="bg-(image:--theme-background-gradiant) text-white px-8 py-2.5 rounded-sm font-semibold tracking-wide hover:opacity-90 transition-all shadow-md mt-2">
        See Live Demos
      </button>
    </section>
  );
}
