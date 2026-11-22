import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { magentoFetch } from "@/lib/graphql/server/magento-fetch";
import type { Locale } from "@/lib/store";
import { AddressConfigQuery } from "../queries/address-config";
import type { AddressConfig } from "../types";

const toList = (value: string | null | undefined) =>
  (value ?? "").split(",").map((s) => s.trim()).filter(Boolean);

/** Public config; country names are localized per Store View. */
export async function getAddressConfig(locale: Locale): Promise<AddressConfig> {
  "use cache";
  cacheLife("hours");
  cacheTag("address-config");

  const data = await magentoFetch({ query: AddressConfigQuery, locale });
  const countries = (data.countries ?? [])
    .filter((country) => country?.id)
    .map((country) => ({
      code: country!.id!,
      name: country!.full_name_locale ?? country!.id!,
      regions: (country!.available_regions ?? [])
        .filter((region) => region?.id != null)
        .map((region) => ({ id: region!.id!, name: region!.name ?? "" })),
    }));

  return {
    countries,
    defaultCountry: data.storeConfig?.default_country ?? null,
    regionRequired: toList(data.storeConfig?.countries_with_required_region),
    postcodeOptional: toList(data.storeConfig?.optional_zip_countries),
  };
}
