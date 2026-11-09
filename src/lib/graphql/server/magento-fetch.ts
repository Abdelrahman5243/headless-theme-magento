import type { TypedDocumentNode } from "@graphql-typed-document-node/core";
import { print } from "graphql";
import { getServerEnv } from "@/lib/config/env";
import { getStoreConfig, type Locale } from "@/lib/config/store";
import {
  MAGENTO_ERROR_CATEGORY,
  MagentoError,
  type GraphQLErrorItem,
} from "@/lib/errors";

type GraphQLResponse<TData> = {
  data?: TData;
  errors?: GraphQLErrorItem[];
};

type MagentoFetchOptions<TData, TVariables> = {
  /** Generated document from `graphql()` — gives typed data and variables. */
  query: TypedDocumentNode<TData, TVariables>;
  locale: Locale;
  /** Customer token. Authenticated requests must never be cached publicly. */
  token?: string;
} & (TVariables extends Record<string, never>
  ? { variables?: TVariables }
  : { variables: TVariables });

/**
 * The only server-side entry point to Magento GraphQL.
 * Resolves the Store header from the locale and classifies errors.
 * Caching is applied by callers via `use cache` (cache key includes locale).
 */
export async function magentoFetch<TData, TVariables>({
  query,
  variables,
  locale,
  token,
}: MagentoFetchOptions<TData, TVariables>): Promise<TData> {
  const { MAGENTO_GRAPHQL_URL } = getServerEnv();
  const { storeCode } = getStoreConfig(locale);

  const headers: HeadersInit = {
    "Content-Type": "application/json",
    Store: storeCode,
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  let response: Response;
  try {
    response = await fetch(MAGENTO_GRAPHQL_URL, {
      method: "POST",
      headers,
      body: JSON.stringify({ query: print(query), variables }),
    });
  } catch (cause) {
    throw new MagentoError("network", "Unable to reach Magento", { cause });
  }

  if (!response.ok) {
    throw new MagentoError("http", `Magento responded with ${response.status}`, {
      status: response.status,
    });
  }

  const body = (await response.json()) as GraphQLResponse<TData>;

  if (body.errors?.length) {
    const isAuth = body.errors.some(
      (e) => e.extensions?.category === MAGENTO_ERROR_CATEGORY.authorization,
    );
    throw new MagentoError(
      isAuth ? "authentication" : "graphql",
      body.errors[0].message,
      { graphqlErrors: body.errors },
    );
  }

  if (!body.data) {
    throw new MagentoError("graphql", "Magento returned no data");
  }

  return body.data;
}
