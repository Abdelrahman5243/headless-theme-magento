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
    building: "",
    floor: "",
    apartment: "",
    landmark: "",
    city: "",
    country,
    region: "",
    postcode: "",
  };
}

const optional = (value: string) => value.trim() || undefined;

/** Form values -> cart address (checkout). */
export function toCartAddressInput(
  values: AddressValues,
  saveInAddressBook = false,
): CartAddressInput {
  return {
    firstname: values.firstname.trim(),
    lastname: values.lastname.trim(),
    telephone: values.telephone.trim(),
    street: [values.street.trim()],
    building_number: optional(values.building),
    floor_number: optional(values.floor),
    apartment_number: optional(values.apartment),
    mark: optional(values.landmark),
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
    street: [values.street.trim()],
    building_number: optional(values.building),
    floor_number: optional(values.floor),
    apartment_number: optional(values.apartment),
    mark: optional(values.landmark),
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
  return {
    firstname: address.firstname ?? "",
    lastname: address.lastname ?? "",
    telephone: address.telephone ?? "",
    street: (address.street ?? []).filter(Boolean).join(", "),
    building: address.building_number ?? "",
    floor: address.floor_number ?? "",
    apartment: address.apartment_number ?? "",
    landmark: address.mark ?? "",
    city: address.city ?? "",
    country: address.country_code ?? "",
    region: address.region?.region_id ? String(address.region.region_id) : "",
    postcode: address.postcode ?? "",
  };
}
