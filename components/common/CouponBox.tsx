"use client";

import React from "react";
import { Tag, CheckCircle2, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { Coupon } from "@/lib/coupons";

const getDiscountLabel = (coupon: Coupon) =>
  coupon.discountType === "percentage" ? `${coupon.discountValue}% OFF` : `€${coupon.discountValue} OFF`;

interface CouponBoxProps {
  suggestedCoupon: Coupon | null;
  couponInput: string;
  setCouponInput: (val: string) => void;
  appliedCoupon: Coupon | null;
  discountAmount: number;
  errorMsg: string | null;
  applyCoupon: (code?: string) => void;
  removeCoupon: () => void;
  className?: string;
}

export default function CouponBox({
  suggestedCoupon,
  couponInput,
  setCouponInput,
  appliedCoupon,
  discountAmount,
  errorMsg,
  applyCoupon,
  removeCoupon,
  className = "",
}: CouponBoxProps) {

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    applyCoupon();
  };

  return (
    <div className={`flex flex-col gap-3 py-4 border-t border-b border-theme-gray-100 ${className}`}>
      <div className="flex items-center justify-between">
        <label htmlFor="coupon-code" className="text-[13px] font-bold text-theme-dark-blue flex items-center gap-1.5">
          <Tag className="w-4 h-4 text-theme-pink" />
          <span>Promo / Coupon Code</span>
        </label>
        {appliedCoupon && (
          <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" />
            Applied
          </span>
        )}
      </div>

      {appliedCoupon ? (
        <div className="bg-emerald-50/80 border border-emerald-200/80 rounded-lg p-3 flex items-center justify-between gap-3 shadow-xs">
          <div className="flex flex-col text-left min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-mono font-extrabold text-[14px] text-emerald-700 tracking-wider">
                {appliedCoupon.code}
              </span>
              <span className="text-[11px] font-bold bg-emerald-600 text-white px-1.5 py-0.5 rounded-sm">
                {getDiscountLabel(appliedCoupon)}
              </span>
            </div>
            <span className="text-[12px] text-emerald-800/80 font-medium truncate mt-0.5">
              You saved €{discountAmount.toFixed(2)}
            </span>
          </div>

          <button
            type="button"
            onClick={removeCoupon}
            className="p-1.5 hover:bg-emerald-100 text-emerald-700 hover:text-emerald-900 rounded-full transition-colors shrink-0 cursor-pointer"
            title="Remove Coupon"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          {suggestedCoupon && (
            <button
              type="button"
              onClick={() => applyCoupon(suggestedCoupon.code)}
              className="w-full group bg-white border border-theme-gray-200 hover:border-theme-pink rounded-sm p-3 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer"
            >
              <span className="flex flex-col min-w-0">
                <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="font-mono font-extrabold text-[14px] text-theme-dark-blue tracking-wider">
                    {suggestedCoupon.code}
                  </span>
                  <span className="text-[12px] font-bold text-theme-pink whitespace-nowrap">
                    {getDiscountLabel(suggestedCoupon)}
                  </span>
                </span>
                <span className="text-[12px] text-theme-gray-500 font-medium mt-0.5">
                  {suggestedCoupon.description}
                </span>
              </span>
              <span className="text-[13px] font-bold text-theme-dark-blue group-hover:text-theme-pink underline underline-offset-4 transition-colors shrink-0">
                Use code
              </span>
            </button>
          )}

          <div className="flex gap-2">
            <Input
              id="coupon-code"
              type="text"
              value={couponInput}
              onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
              placeholder="Enter coupon code"
              className="bg-white border-theme-gray-200 h-10 text-[13px] font-mono tracking-wider uppercase placeholder:font-sans placeholder:normal-case placeholder:tracking-normal rounded-sm flex-1 focus-visible:ring-1 focus-visible:ring-primary focus-visible:border-primary"
            />
            <Button
              type="submit"
              disabled={!couponInput.trim()}
              className="h-10 px-4 text-[13px] font-bold bg-theme-dark-blue hover:bg-theme-dark-blue-hover text-white rounded-sm shrink-0 cursor-pointer disabled:opacity-50"
            >
              Apply
            </Button>
          </div>

          {errorMsg && (
            <p className="text-[12px] text-theme-error font-medium leading-tight">
              {errorMsg}
            </p>
          )}
        </form>
      )}
    </div>
  );
}
