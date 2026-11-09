"use client";

import { useState, type ReactNode } from "react";
import { ApolloProvider } from "@apollo/client/react";
import type { Locale } from "@/lib/config/store";
import { makeApolloClient } from "./apollo-client";

/**
 * Browser: one client per Store View, reused for the page's lifetime.
 * Server (SSR of client components): a fresh client per render, so no cache
 * is ever shared between requests or users.
 */
const browserClients = new Map<Locale, ReturnType<typeof makeApolloClient>>();

function getClient(locale: Locale) {
  if (typeof window === "undefined") return makeApolloClient(locale);
  let client = browserClients.get(locale);
  if (!client) {
    client = makeApolloClient(locale);
    browserClients.set(locale, client);
  }
  return client;
}

export function AppApolloProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  const [client] = useState(() => getClient(locale));
  return <ApolloProvider client={client}>{children}</ApolloProvider>;
}
