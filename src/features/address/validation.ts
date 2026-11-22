import { z } from "zod";
import type { MessageKey } from "@/i18n/types";
import type { AddressConfig, AddressValues } from "./types";

export type AddressErrors = Partial<Record<keyof AddressValues, MessageKey>>;

const required = z.string().trim().min(1, "address.validation.required");

/**
 * Mirrors Magento's rules for the chosen country (region / postcode
 * requirements come from Magento's config). Magento still validates on its
 * side; this gives instant feedback. Used by checkout and the address book.
 */
export function validateAddress(values: AddressValues, config: AddressConfig): AddressErrors {
  const country = config.countries.find((c) => c.code === values.country);
  const regionRequired =
    config.regionRequired.includes(values.country) && (country?.regions.length ?? 0) > 0;
  const postcodeOptional = config.postcodeOptional.includes(values.country);

  const schema = z.object({
    firstname: required,
    lastname: required,
    telephone: required,
    street: required,
    city: required,
    country: required,
    region: regionRequired ? required : z.string(),
    postcode: postcodeOptional ? z.string() : required,
  });

  const result = schema.safeParse(values);
  if (result.success) return {};
  const errors: AddressErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as keyof AddressValues;
    errors[field] ??= issue.message as MessageKey;
  }
  return errors;
}
