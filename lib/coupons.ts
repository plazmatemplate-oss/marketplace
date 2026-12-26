import type { CartItem, Product } from "@/types/api";

// Products in this category are modules; every other category holds themes.
export const MODULE_CATEGORY_SLUG = "custom-modules";

export interface Coupon {
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number; // e.g. 50 for 50%, 15 for €15
  description: string;
  minSpend?: number;
  themesOnly?: boolean;
}

// Keep in sync with COUPONS in the backend (marketplace-be/utils/coupons.js),
// which decides the amount that is actually charged.
export const AVAILABLE_COUPONS: Coupon[] = [
  {
    code: "PLAZMA100",
    discountType: "percentage",
    discountValue: 100,
    description: "Get any theme for free",
    themesOnly: true,
  },
  {
    code: "PLAZMA50",
    discountType: "percentage",
    discountValue: 50,
    description: "50% off on any theme & module purchase",
  },
  // {
  //   code: "PLAZMA20",
  //   discountType: "percentage",
  //   discountValue: 20,
  //   description: "20% off storewide discount",
  // },
  // {
  //   code: "WELCOME10",
  //   discountType: "percentage",
  //   discountValue: 10,
  //   description: "10% off welcome discount",
  // },
  // {
  //   code: "FLAT15",
  //   discountType: "fixed",
  //   discountValue: 15,
  //   description: "€15 flat discount on order total",
  // },
];

// The one coupon shown in the banners and the coupon box
export const FEATURED_COUPON = AVAILABLE_COUPONS[0];

export const isThemeProduct = (product?: Product): boolean =>
  typeof product?.category === "object" && !!product.category?.slug && product.category.slug !== MODULE_CATEGORY_SLUG;

export interface CartTotals {
  subtotal: number;
  themeSubtotal: number;
}

export function getCartTotals(items: CartItem[]): CartTotals {
  return items.reduce<CartTotals>(
    (totals, item) => {
      const prod = typeof item.book === "object" ? item.book : typeof item.product === "object" ? item.product : null;
      const lineTotal = (typeof prod?.price === "number" ? prod.price : 0) * (item.quantity || 1);
      const categorySlug = typeof prod?.category === "object" ? prod.category?.slug : undefined;
      const isTheme = !!categorySlug && categorySlug !== MODULE_CATEGORY_SLUG;

      return {
        subtotal: totals.subtotal + lineTotal,
        themeSubtotal: totals.themeSubtotal + (isTheme ? lineTotal : 0),
      };
    },
    { subtotal: 0, themeSubtotal: 0 }
  );
}

export interface ValidationResult {
  valid: boolean;
  message: string;
  discountAmount: number;
  coupon?: Coupon;
}

export function validateCoupon(code: string, { subtotal, themeSubtotal }: CartTotals): ValidationResult {
  const cleanCode = code.trim().toUpperCase();
  if (!cleanCode) {
    return { valid: false, message: "Please enter a coupon code.", discountAmount: 0 };
  }

  const coupon = AVAILABLE_COUPONS.find((c) => c.code === cleanCode);
  if (!coupon) {
    return { valid: false, message: `Invalid coupon code. Try ${FEATURED_COUPON.code} to get any theme for free!`, discountAmount: 0 };
  }

  if (coupon.minSpend && subtotal < coupon.minSpend) {
    return {
      valid: false,
      message: `Minimum order amount of €${coupon.minSpend.toFixed(2)} required for code ${coupon.code}.`,
      discountAmount: 0,
    };
  }

  const eligibleSubtotal = coupon.themesOnly ? themeSubtotal : subtotal;
  if (eligibleSubtotal <= 0) {
    return {
      valid: false,
      message: `Coupon ${coupon.code} is valid on themes only. Add a theme to your cart to use it.`,
      discountAmount: 0,
    };
  }

  let discountAmount = 0;
  if (coupon.discountType === "percentage") {
    discountAmount = Math.round(eligibleSubtotal * coupon.discountValue) / 100;
  } else {
    discountAmount = Math.min(coupon.discountValue, eligibleSubtotal);
  }

  return {
    valid: true,
    message: `Coupon "${coupon.code}" applied successfully! You saved €${discountAmount.toFixed(2)}.`,
    discountAmount,
    coupon,
  };
}
