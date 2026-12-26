"use client";
import Image from "next/image";

export default function TrustedExcellence() {
  return (
    <section className="section-padding text-center">
      <div className="container mx-auto">
        <div className="bg-white rounded-tl-[80px] rounded-br-[80px] p-8 md:p-12 relative overflow-hidden shadow-md mx-auto w-full">

          <div className="absolute top-0 left-0 w-32 h-32 bg-theme-light-blue/40 rounded-br-[100px] -z-10"></div>
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-theme-light-blue/40 rounded-tl-[100px] -z-10"></div>

          <div className="flex justify-center mb-6">
            <Image
              src="/images/home/presta-superhero.png"
              alt="Prestashop Superhero Mascot"
              width={260}
              height={196}
              className="h-49 max-w-65 w-auto object-contain"
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
          </div>

          <h2 className="text-2xl md:text-[28px] font-bold text-theme-dark-blue uppercase tracking-wide mb-8">
            PrestaShop Themes & Templates for Every Business
          </h2>

          <div className="max-w-5xl mx-auto space-y-5 text-[15px] text-theme-gray-500 leading-relaxed">
            <p>
              Looking for a PrestaShop theme for your online store? Choose from{" "}
              <strong className="font-bold text-theme-gray-900">Plazma Themes</strong> responsive PrestaShop{" "}
              <strong className="font-bold text-transparent bg-clip-text bg-(image:--theme-background-gradiant)">
                themes and templates.
              </strong>
            </p>

            <p>
              We offer <strong className="font-bold text-theme-gray-800">e-commerce templates</strong> for many types of business, including fashion, shoes, jewelry, electronics, home appliances, furniture and home decor, food and restaurants, organic and grocery, health and beauty, automotive, books, arts and crafts, and sports.
            </p>

            <p>
              Every theme has a responsive design, so your store looks good on phones, tablets and computers.
            </p>

            <p>
              Our <strong className="font-bold text-theme-gray-800">expert support</strong> team is always ready to help,{" "}
              <strong className="font-bold text-theme-gray-800">providing 24/7 assistance</strong> if you need help. Choose{" "}
              <strong className="font-bold text-transparent bg-clip-text bg-(image:--theme-background-gradiant)">
                Plazma Themes
              </strong>{" "}
              and find the right design for your store.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
