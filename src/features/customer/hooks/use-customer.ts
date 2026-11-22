"use client";

import { useEffect, useState } from "react";
import { useApolloClient, useMutation, useQuery } from "@apollo/client/react";
import { useLocale } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import type { MessageKey } from "@/i18n/types";
import { errorMessageKey } from "@/lib/errors/messages";
import { routes } from "@/lib/routes";
import type { CustomerAddressInput } from "@/lib/graphql/generated/graphql";
import {
  CreateCustomerAddressMutation,
  DeleteCustomerAddressMutation,
  UpdateCustomerAddressMutation,
} from "../mutations/addresses";
import { ChangeCustomerPasswordMutation, UpdateCustomerNameMutation } from "../mutations/profile";
import { CustomerAddressesQuery } from "../queries/addresses";
import { CustomerAccountQuery, CustomerSummaryQuery } from "../queries/customer";
import { CustomerOrderQuery } from "../queries/order";
import type { AuthResult } from "../types";

/** `customer` is null when signed out. Private: browser-only. */
export function useCustomerSummary() {
  const { data, loading } = useQuery(CustomerSummaryQuery, { ssr: false });
  return { customer: data?.customer ?? null, loading };
}

export function useCustomerAccount() {
  const { data, loading, error, refetch } = useQuery(CustomerAccountQuery, {
    ssr: false,
    fetchPolicy: "network-only",
  });
  return { customer: data?.customer ?? null, loading, error, refetch };
}

/**
 * Runs an auth Server Action, then resets Apollo: customer-specific data must
 * never outlive a session change (cart count refetches the merged cart).
 */
export function useAuthAction<TValues>(
  action: (locale: string, values: TValues) => Promise<AuthResult>,
  redirectTo: string,
) {
  const client = useApolloClient();
  const router = useRouter();
  const locale = useLocale();
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<{ error: MessageKey; field?: string } | null>(null);

  async function run(values: TValues) {
    setPending(true);
    setResult(null);
    try {
      const outcome = await action(locale, values);
      if (!outcome.ok) {
        setResult({ error: outcome.error, field: outcome.field });
        return;
      }
      await client.resetStore();
      router.push(redirectTo);
    } catch (error) {
      setResult({ error: errorMessageKey(error) });
    } finally {
      setPending(false);
    }
  }
  return { run, pending, result };
}

/**
 * The one guard for private pages: once data has loaded and there is no
 * customer (the proxy returns null when signed out), go to sign-in.
 * Returns true while redirecting so callers can keep showing a loader.
 */
export function useSignInRedirect(signedOut: boolean): boolean {
  const router = useRouter();
  useEffect(() => {
    if (signedOut) router.replace(routes.signIn());
  }, [signedOut, router]);
  return signedOut;
}

export function useCustomerOrder(number: string) {
  const { data, loading, error, refetch } = useQuery(CustomerOrderQuery, {
    variables: { number },
    ssr: false,
    fetchPolicy: "network-only",
  });
  const customer = data?.customer;
  return {
    signedOut: !loading && !error && data !== undefined && !customer,
    order: customer?.orders?.items?.[0] ?? null,
    loading,
    error,
    refetch,
  };
}

export function useUpdateCustomerName() {
  const [mutate, state] = useMutation(UpdateCustomerNameMutation);
  const updateName = (firstname: string, lastname: string) =>
    mutate({ variables: { firstname, lastname } });
  return { updateName, ...state };
}

export function useChangePassword() {
  const [mutate, state] = useMutation(ChangeCustomerPasswordMutation);
  const changePassword = (currentPassword: string, newPassword: string) =>
    mutate({ variables: { currentPassword, newPassword } });
  return { changePassword, ...state };
}

/** Saved addresses; `signedOut` once loaded without a customer. */
export function useCustomerAddresses() {
  const { data, loading, error, refetch } = useQuery(CustomerAddressesQuery, { ssr: false });
  const customer = data?.customer;
  return {
    signedOut: !loading && !error && data !== undefined && !customer,
    addresses: (customer?.addresses ?? []).filter((a) => a !== null),
    loading,
    error,
    refetch,
  };
}

/**
 * Address mutations refetch the list: changing a default flag on one address
 * changes the others too, which a single returned entity cannot express.
 */
export function useAddressMutations() {
  const refetchQueries = [{ query: CustomerAddressesQuery }];
  const [create, createState] = useMutation(CreateCustomerAddressMutation, { refetchQueries, awaitRefetchQueries: true });
  const [update, updateState] = useMutation(UpdateCustomerAddressMutation, { refetchQueries, awaitRefetchQueries: true });
  const [remove, removeState] = useMutation(DeleteCustomerAddressMutation, { refetchQueries, awaitRefetchQueries: true });

  return {
    createAddress: (input: CustomerAddressInput) => create({ variables: { input } }),
    updateAddress: (id: number, input: CustomerAddressInput) => update({ variables: { id, input } }),
    deleteAddress: (id: number) => remove({ variables: { id } }),
    loading: createState.loading || updateState.loading || removeState.loading,
  };
}
