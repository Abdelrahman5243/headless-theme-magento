import "server-only";
import type { TypedDocumentNode } from "@graphql-typed-document-node/core";
import { print } from "graphql";
import { getServerEnv } from "@/lib/config/env";
import type { Locale } from "@/lib/store";
import { getStore } from "@/lib/store/server";
import {
  classifyGraphQLErrors,
  MagentoError,
  type GraphQLErrorItem,
} from "@/lib/errors";

export type GraphQLResponse<TData = unknown> = {
  data?: TData | null;
  errors?: GraphQLErrorItem[];
};

type ExecuteOptions = {
  query: string;
  variables?: Record<string, unknown>;
  operationName?: string | null;
  /** Magento Store View code. Omitted only for store-agnostic queries. */
  storeCode?: string;
  /** Customer token. Authenticated requests must never be cached publicly. */
  token?: string;
};

/**
 * Low-level transport. Throws only network/HTTP errors; GraphQL errors are
 * returned as-is (the /api/graphql proxy forwards them to Apollo unchanged).
 */
export async function executeMagento({
  query,
  variables,
  operationName,
  storeCode,
  token,
}: ExecuteOptions): Promise<GraphQLResponse> {
  const { MAGENTO_GRAPHQL_URL } = getServerEnv();

  let response: Response;
  try {
    response = await fetch(MAGENTO_GRAPHQL_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(storeCode ? { Store: storeCode } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({ query, variables, operationName }),
    });
  } catch (cause) {
    throw new MagentoError("network", "Unable to reach Magento", { cause });
  }

  if (!response.ok) {
    throw new MagentoError("http", `Magento responded with ${response.status}`, {
      status: response.status,
    });
  }

  return (await response.json()) as GraphQLResponse;
}

type MagentoFetchOptions<TData, TVariables> = {
  /** Generated document from `graphql()` — gives typed data and variables. */
  query: TypedDocumentNode<TData, TVariables>;
  locale: Locale;
  token?: string;
} & (TVariables extends Record<string, never>
  ? { variables?: TVariables }
  : { variables: TVariables });

/**
 * Typed entry point for server code. Resolves the Store header from the
 * locale (via Magento's Store View list) and throws a classified MagentoError
 * on any failure. Caching is applied by callers via `use cache`.
 */
export async function magentoFetch<TData, TVariables>({
  query,
  variables,
  locale,
  token,
}: MagentoFetchOptions<TData, TVariables>): Promise<TData> {
  const store = await getStore(locale);
  if (!store) throw new Error(`Unknown Store View locale: ${locale}`);

  const body = await executeMagento({
    query: print(query),
    variables: variables as Record<string, unknown> | undefined,
    storeCode: store.storeCode,
    token,
  });

  if (body.errors?.length) {
    throw new MagentoError(
      classifyGraphQLErrors(body.errors),
      body.errors[0].message,
      { graphqlErrors: body.errors },
    );
  }

  if (!body.data) {
    throw new MagentoError("graphql", "Magento returned no data");
  }

  return body.data as TData;
}
