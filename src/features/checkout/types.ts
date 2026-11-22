/** View model of Magento's checkout configuration (built from generated types). */
export type CheckoutCountry = {
  code: string;
  name: string;
  regions: { id: number; name: string }[];
};

export type CheckoutConfig = {
  countries: CheckoutCountry[];
  defaultCountry: string | null;
  /** Countries where Magento requires a region. */
  regionRequired: string[];
  /** Countries where Magento allows an empty postcode. */
  postcodeOptional: string[];
};
