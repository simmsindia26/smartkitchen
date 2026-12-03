export type PaymentOption = "PREPAID" | "COD" | "ADVANCE_25_COD";

export interface DiscountPricing {
  originalPrice: number;
  finalPrice: number;
  discountAmount: number;
  discountPercent: number;
  eligible: boolean;
}

export const isDiscountEligiblePayment = (option: PaymentOption): boolean =>
  option === "PREPAID" || option === "ADVANCE_25_COD";

export const calculatePaymentDiscount = (
  price: number,
  discountPrice: number,
  paymentOption: PaymentOption
): DiscountPricing => {
  const hasValidDiscount = discountPrice > 0 && discountPrice < price;
  const eligible = isDiscountEligiblePayment(paymentOption) && hasValidDiscount;
  const finalPrice = eligible ? discountPrice : price;
  const discountAmount = Math.max(0, price - finalPrice);

  return {
    originalPrice: price,
    finalPrice,
    discountAmount,
    discountPercent:
      eligible && price > 0
        ? Math.round((discountAmount / price) * 100)
        : 0,
    eligible,
  };
};
