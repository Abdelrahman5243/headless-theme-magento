export const STORE_CONFIG_QUERY = /* GraphQL */ `
  query StoreConfig {
    storeConfig {
      store_code
      store_name
      locale
      base_currency_code
    }
  }
`;

// TODO: replace with GraphQL Code Generator output once codegen is set up.
export type StoreConfigQuery = {
  storeConfig: {
    store_code: string;
    store_name: string | null;
    locale: string | null;
    base_currency_code: string | null;
  } | null;
};
