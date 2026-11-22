import { graphql } from "@/lib/graphql/generated";

/** Server-side, public: countries/regions and address rules from Magento. */
export const AddressConfigQuery = graphql(`
  query AddressConfig {
    countries {
      id
      full_name_locale
      available_regions {
        id
        name
      }
    }
    storeConfig {
      default_country
      countries_with_required_region
      optional_zip_countries
    }
  }
`);
