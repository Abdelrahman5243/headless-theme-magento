import {
  ApolloClient,
  ApolloLink,
  CombinedGraphQLErrors,
  HttpLink,
  InMemoryCache,
  defaultDataIdFromObject,
} from "@apollo/client";
import { ErrorLink } from "@apollo/client/link/error";
import type { Locale } from "@/lib/config/store";
import { classifyGraphQLErrors } from "@/lib/errors";
import possibleTypes from "@/lib/graphql/generated/possible-types";

/** Centralized logging; feature errors are still handled by their owners. */
const errorLink = new ErrorLink(({ error, operation }) => {
  const kind = CombinedGraphQLErrors.is(error)
    ? classifyGraphQLErrors(error.errors)
    : "network";
  if (process.env.NODE_ENV !== "production") {
    console.error(`[apollo:${kind}] ${operation.operationName}:`, error.message);
  }
  // Authentication handling (token refresh / logout) plugs in here later.
});

function createCache() {
  return new InMemoryCache({
    possibleTypes: possibleTypes.possibleTypes,
    // Magento identifies entities by `uid`, not `id`.
    dataIdFromObject(object) {
      if (typeof object.uid === "string") {
        return `${object.__typename}:${object.uid}`;
      }
      return defaultDataIdFromObject(object);
    },
    typePolicies: {
      // One cart per session; its ID is intentionally never queried.
      Cart: { keyFields: [] },
    },
  });
}

/** Creates a client bound to one Store View (its own cache). */
export function makeApolloClient(locale: Locale) {
  return new ApolloClient({
    cache: createCache(),
    link: ApolloLink.from([
      errorLink,
      new HttpLink({ uri: "/api/graphql", headers: { "X-Locale": locale } }),
    ]),
  });
}
