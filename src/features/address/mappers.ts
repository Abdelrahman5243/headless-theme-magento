import type {
  CartAddressInput,
  CountryCodeEnum,
  CustomerAddressFieldsFragment,
  CustomerAddressInput,
} from "@/lib/graphql/generated/graphql";
import type { AddressConfig, AddressValues } from "./types";

/** Blank form, preselecting Magento's default country when it is allowed. */
export function emptyAddress(config: AddressConfig): AddressValues {
  const country = config.countries.some((c) => c.code === config.defaultCountry)
    ? config.defaultCountry!
    : (config.countries[0]?.code ?? "");
  return {
    firstname: "",
    lastname: "",
    telephone: "",
    street: "",
    streetDetails: "",
    city: "",
    country,
    region: "",
    postcode: "",
  };
}

const optional = (value: string) => value.trim() || undefined;

/** Two lines at most: Magento's default limit (`customer/address/street_lines`). */
const toStreetLines = (values: AddressValues) =>
  [values.street.trim(), values.streetDetails.trim()].filter(Boolean);

/** Form values -> cart address (checkout). */
export function toCartAddressInput(
  values: AddressValues,
  saveInAddressBook = false,
): CartAddressInput {
  return {
    firstname: values.firstname.trim(),
    lastname: values.lastname.trim(),
    telephone: values.telephone.trim(),
    street: toStreetLines(values),
    city: values.city.trim(),
    country_code: values.country,
    region_id: values.region ? Number(values.region) : undefined,
    postcode: optional(values.postcode),
    save_in_address_book: saveInAddressBook,
  };
}

/** Form values -> customer address (address book). */
export function toCustomerAddressInput(
  values: AddressValues,
  defaults: { shipping?: boolean; billing?: boolean } = {},
): CustomerAddressInput {
  return {
    firstname: values.firstname.trim(),
    lastname: values.lastname.trim(),
    telephone: values.telephone.trim(),
    street: toStreetLines(values),
    city: values.city.trim(),
    country_code: values.country as CountryCodeEnum,
    region: values.region ? { region_id: Number(values.region) } : undefined,
    postcode: optional(values.postcode),
    ...(defaults.shipping !== undefined ? { default_shipping: defaults.shipping } : {}),
    ...(defaults.billing !== undefined ? { default_billing: defaults.billing } : {}),
  };
}

/** Saved address -> form values (editing). */
export function fromCustomerAddress(address: CustomerAddressFieldsFragment): AddressValues {
  const [street = "", ...details] = (address.street ?? []).filter((line): line is string => Boolean(line));
  return {
    firstname: address.firstname ?? "",
    lastname: address.lastname ?? "",
    telephone: address.telephone ?? "",
    street,
    streetDetails: details.join(", "),
    city: address.city ?? "",
    country: address.country_code ?? "",
    region: address.region?.region_id ? String(address.region.region_id) : "",
    postcode: address.postcode ?? "",
  };
}
