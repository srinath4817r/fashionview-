/**
 * Formats integer amounts consistently in Indian Rupees (INR) with en-IN digit grouping.
 */
export function formatINR(amount: number, showDecimals = false): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: showDecimals ? 2 : 0,
    maximumFractionDigits: showDecimals ? 2 : 0,
  }).format(amount);
}

/** Standard apparel GST rate (12% = 6% CGST + 6% SGST) */
export const APPAREL_GST_RATE = 0.12;
export const FREE_DELIVERY_THRESHOLD_INR = 2999;
export const STANDARD_DELIVERY_FEE_INR = 99;
export const EXPRESS_DELIVERY_FEE_INR = 199;
