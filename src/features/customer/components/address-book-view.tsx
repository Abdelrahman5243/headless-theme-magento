"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { LoadingState } from "@/components/shared/loading-state";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  AddressFields,
  AddressSummary,
  emptyAddress,
  fromCustomerAddress,
  toCustomerAddressInput,
  validateAddress,
  type AddressConfig,
  type AddressErrors,
} from "@/features/address";
import { Link } from "@/i18n/navigation";
import type { MessageKey } from "@/i18n/types";
import { errorMessageKey } from "@/lib/errors/messages";
import type { CustomerAddressFieldsFragment } from "@/lib/graphql/generated/graphql";
import { routes } from "@/lib/routes";
import {
  useAddressMutations,
  useCustomerAddresses,
  useSignInRedirect,
} from "../hooks/use-customer";

type Feedback = { tone: "success" | "error"; message: MessageKey } | null;

function AddressForm({
  config,
  address,
  onDone,
}: {
  config: AddressConfig;
  /** Existing address to edit; omitted for a new one. */
  address?: CustomerAddressFieldsFragment;
  onDone: (feedback: Feedback) => void;
}) {
  const t = useTranslations("address.book");
  const tRoot = useTranslations();
  const { createAddress, updateAddress, loading } = useAddressMutations();
  const [values, setValues] = useState(() =>
    address ? fromCustomerAddress(address) : emptyAddress(config),
  );
  const [errors, setErrors] = useState<AddressErrors>({});
  const [defaults, setDefaults] = useState({
    shipping: address?.default_shipping ?? false,
    billing: address?.default_billing ?? false,
  });
  const [error, setError] = useState<MessageKey | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const found = validateAddress(values, config);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const input = toCustomerAddressInput(values, defaults);
    try {
      if (address?.id) await updateAddress(address.id, input);
      else await createAddress(input);
      onDone({ tone: "success", message: "address.book.saved" });
    } catch (e) {
      setError(errorMessageKey(e));
    }
  }

  const idPrefix = `address-${address?.id ?? "new"}`;
  return (
    <form onSubmit={handleSubmit} noValidate className="flex max-w-2xl flex-col gap-4 rounded border border-border p-4">
      <AddressFields config={config} values={values} errors={errors} onChange={setValues} idPrefix={idPrefix} />
      {(["shipping", "billing"] as const).map((kind) => (
        <label key={kind} className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={defaults[kind]}
            onChange={(e) => setDefaults((d) => ({ ...d, [kind]: e.target.checked }))}
          />
          {t(kind === "shipping" ? "makeDefaultShipping" : "makeDefaultBilling")}
        </label>
      ))}
      {error && <Alert tone="error">{tRoot(error)}</Alert>}
      <div className="flex gap-3">
        <Button type="submit" loading={loading} loadingLabel={tRoot("common.loading")}>
          {t("save")}
        </Button>
        <Button variant="secondary" onClick={() => onDone(null)}>
          {t("cancel")}
        </Button>
      </div>
    </form>
  );
}

/** Private: list, add, edit, delete and default flags for saved addresses. */
export function AddressBookView({ config }: { config: AddressConfig }) {
  const t = useTranslations("address.book");
  const tRoot = useTranslations();
  const { addresses, signedOut, loading, error, refetch } = useCustomerAddresses();
  const { deleteAddress, loading: deleting } = useAddressMutations();
  const redirecting = useSignInRedirect(signedOut);
  const [editing, setEditing] = useState<number | "new" | null>(null);
  const [feedback, setFeedback] = useState<Feedback>(null);

  if (loading || redirecting) return <LoadingState />;
  if (error) return <ErrorState error={error} onRetry={() => refetch()} />;

  function done(result: Feedback) {
    setEditing(null);
    setFeedback(result);
  }

  async function handleDelete(id: number) {
    if (!window.confirm(t("confirmDelete"))) return;
    setFeedback(null);
    try {
      await deleteAddress(id);
      setFeedback({ tone: "success", message: "address.book.deleted" });
    } catch (e) {
      setFeedback({ tone: "error", message: errorMessageKey(e) });
    }
  }

  return (
    <div className="flex flex-col gap-6">
      {feedback && <Alert tone={feedback.tone}>{tRoot(feedback.message)}</Alert>}

      {addresses.length === 0 && editing !== "new" && <EmptyState message="address.book.empty" />}

      <ul className="flex flex-col gap-4">
        {addresses.map((address) =>
          editing === address.id ? (
            <li key={address.id}>
              <AddressForm config={config} address={address} onDone={done} />
            </li>
          ) : (
            <li key={address.id} className="flex flex-col gap-2 rounded border border-border p-4">
              <AddressSummary values={fromCustomerAddress(address)} config={config} />
              {address.default_shipping && <p className="text-sm text-primary">{t("defaultShipping")}</p>}
              {address.default_billing && <p className="text-sm text-primary">{t("defaultBilling")}</p>}
              <div className="flex gap-3">
                <Button variant="secondary" onClick={() => setEditing(address.id!)}>
                  {t("edit")}
                </Button>
                <Button variant="secondary" disabled={deleting} onClick={() => handleDelete(address.id!)}>
                  {t("delete")}
                </Button>
              </div>
            </li>
          ),
        )}
      </ul>

      {editing === "new" ? (
        <AddressForm config={config} onDone={done} />
      ) : (
        <div>
          <Button onClick={() => setEditing("new")}>{t("add")}</Button>
        </div>
      )}

      <Link href={routes.account()} className="underline">
        {tRoot("customer.backToAccount")}
      </Link>
    </div>
  );
}
