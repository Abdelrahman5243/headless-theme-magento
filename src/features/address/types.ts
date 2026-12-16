/** View model of Magento's address configuration (built from generated types). */
export type AddressCountry = {
  code: string;
  name: string;
  regions: { id: number; name: string }[];
};

export type AddressConfig = {
  countries: AddressCountry[];
  defaultCountry: string | null;
  /** Countries where Magento requires a region. */
  regionRequired: string[];
  /** Countries where Magento allows an empty postcode. */
  postcodeOptional: string[];
};

/**
 * One address shape for every form (checkout, address book). `street` and the
 * optional `streetDetails` (apartment, building, floor, landmark) are Magento's
 * two standard street lines, so addresses work on any store.
 */
export type AddressValues = {
  firstname: string;
  lastname: string;
  telephone: string;
  street: string;
  streetDetails: string;
  city: string;
  country: string;
  region: string;
  postcode: string;
};
