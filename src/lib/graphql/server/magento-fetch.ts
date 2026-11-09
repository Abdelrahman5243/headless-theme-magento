import "server-only";
import type { TypedDocumentNode } from "@graphql-typed-document-node/core";
import { print } from "graphql";
import { getServerEnv } from "@/lib/config/env";
import { getStoreConfig, type Locale } from "@/lib/config/store";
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
  locale: Locale;
  /** Customer token. Authenticated requests must never be cached publicly. */
  token?: string;
};

/**
 * Low-level transport: sends a request with the Store header resolved from
 * the locale. Throws only network/HTTP errors; GraphQL errors are returned
 * as-is (the /api/graphql proxy forwards them to Apollo unchanged).
 */
export async function executeMagento({
  query,
  variables,
  operationName,
  locale,
  token,
}: ExecuteOptions): Promise<GraphQLResponse> {
  const { MAGENTO_GRAPHQL_URL } = getServerEnv();
  const { storeCode } = getStoreConfig(locale);

  let response: Response;
  try {
    response = await fetch(MAGENTO_GRAPHQL_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Store: storeCode,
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
 * Typed entry point for server code. Throws a classified MagentoError on any
 * failure. Caching is applied by callers via `use cache`.
 */
export async function magentoFetch<TData, TVariables>({
  query,
  variables,
  locale,
  token,
}: MagentoFetchOptions<TData, TVariables>): Promise<TData> {
  const body = await executeMagento({
    query: print(query),
    variables: variables as Record<string, unknown> | undefined,
    locale,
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
