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
 * One address shape for every form (checkout, address book). The optional
 * building/floor/apartment/landmark fields are custom attributes of this
 * Magento instance (useful for delivery in Egypt).
 */
export type AddressValues = {
  firstname: string;
  lastname: string;
  telephone: string;
  street: string;
  building: string;
  floor: string;
  apartment: string;
  landmark: string;
  city: string;
  country: string;
  region: string;
  postcode: string;
};
