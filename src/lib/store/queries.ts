import { graphql } from "@/lib/graphql/generated";

/** Store Views of the current store group (one store, several languages). */
export const AvailableStoresQuery = graphql(`
  query AvailableStores {
    availableStores(useCurrentGroup: true) {
      store_code
      store_name
      store_group_name
      locale
      is_default_store
      store_sort_order
      timezone
    }
  }
`);

export const StoreBrandingQuery = graphql(`
  query StoreBranding {
    storeConfig {
      default_title
      title_prefix
      title_suffix
      copyright
    }
  }
`);
