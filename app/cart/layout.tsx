import { Metadata } from "next";

// The cart page is a client component, so its metadata is set here.
export const metadata: Metadata = {
  title: "Shopping Cart | Plazma Themes",
  description: "Review the PrestaShop themes and modules in your Plazma Themes cart.",
  keywords: ["shopping cart", "Plazma Themes cart", "PrestaShop themes", "PrestaShop modules"],
  alternates: {
    canonical: "/cart",
  },
};

export default function CartLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
