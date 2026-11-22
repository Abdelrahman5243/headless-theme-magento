"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioOption } from "@/components/ui/radio-option";
import { TextField } from "@/components/ui/text-field";
import {
  AddressFields,
  AddressSummary,
  emptyAddress,
  fromCustomerAddress,
  toCartAddressInput,
  validateAddress,
  type AddressConfig,
  type AddressErrors,
  type AddressValues,
} from "@/features/address";
import { useCustomerAddresses } from "@/features/customer/hooks/use-customer";
import type { MessageKey } from "@/i18n/types";
import { errorMessageKey } from "@/lib/errors/messages";
import type { CheckoutCartFieldsFragment } from "@/lib/graphql/generated/graphql";
import { useSetShippingAddress, useSetShippingDetails } from "../hooks/use-checkout";
import { validateEmail } from "../validation";

type Props = { config: AddressConfig; cart: CheckoutCartFieldsFragment; signedIn: boolean };

/** Prefill from the cart's current shipping address (if any). */
function fromCart(cart: Props["cart"], config: AddressConfig): AddressValues {
  const address = cart.shipping_addresses[0];
  if (!address) return emptyAddress(config);
  return {
    ...emptyAddress(config),
    firstname: address.firstname ?? "",
    lastname: address.lastname ?? "",
    telephone: address.telephone ?? "",
    street: address.street?.filter(Boolean).join(", ") ?? "",
    city: address.city ?? "",
    country: address.country.code,
    region: address.region?.region_id ? String(address.region.region_id) : "",
    postcode: address.postcode ?? "",
  };
}

const NEW = "new";

export function ShippingAddressForm({ config, cart, signedIn }: Props) {
  const t = useTranslations();
  const { setShippingDetails, loading: savingGuest } = useSetShippingDetails();
  const { setShippingAddress, loading: savingCustomer } = useSetShippingAddress();
  const { addresses, loading: loadingAddresses } = useCustomerAddresses();

  const [email, setEmail] = useState(cart.email ?? "");
  const [emailError, setEmailError] = useState<MessageKey | null>(null);
  const [values, setValues] = useState(() => fromCart(cart, config));
  const [errors, setErrors] = useState<AddressErrors>({});
  const [saveToBook, setSaveToBook] = useState(true);
  const [choice, setChoice] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<MessageKey | null>(null);

  const saved = signedIn ? addresses : [];
  // Preselect the default shipping address once addresses arrive.
  const selected =
    choice ?? String(saved.find((a) => a.default_shipping)?.id ?? saved[0]?.id ?? NEW);
  const usingNew = saved.length === 0 || selected === NEW;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError(null);

    const foundEmail = signedIn ? null : validateEmail(email);
    const foundAddress = usingNew ? validateAddress(values, config) : {};
    setEmailError(foundEmail);
    setErrors(foundAddress);
    if (foundEmail || Object.keys(foundAddress).length > 0) return;

    try {
      if (!signedIn) {
        await setShippingDetails(email.trim(), toCartAddressInput(values));
      } else if (usingNew) {
        await setShippingAddress({ address: toCartAddressInput(values, saveToBook) });
      } else {
        await setShippingAddress({ customer_address_id: Number(selected) });
      }
    } catch (error) {
      setSubmitError(errorMessageKey(error));
    }
  }

  if (signedIn && loadingAddresses) return null;

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      {!signedIn && (
        <>
          <h3 className="text-sm font-medium text-muted-foreground">{t("checkout.contact")}</h3>
          <TextField
            name="email"
            label={t("checkout.email")}
            type="email"
            autoComplete="email"
            dir="ltr"
            value={email}
            error={emailError ? t(emailError) : undefined}
            onChange={(e) => setEmail(e.target.value)}
          />
        </>
      )}

      {saved.length > 0 && (
        <div role="radiogroup" aria-label={t("address.book.savedAddresses")} className="flex flex-col gap-2">
          {saved.map((address) => (
            <RadioOption
              key={address.id}
              name="saved-address"
              checked={selected === String(address.id)}
              onChange={() => setChoice(String(address.id))}
              label={<AddressSummary values={fromCustomerAddress(address)} config={config} />}
            />
          ))}
          <RadioOption
            name="saved-address"
            checked={selected === NEW}
            onChange={() => setChoice(NEW)}
            label={t("address.book.useNewAddress")}
          />
        </div>
      )}

      {usingNew && (
        <>
          <AddressFields config={config} values={values} errors={errors} onChange={setValues} />
          {signedIn && (
            <label className="flex items-center gap-2 text-sm">
              <Checkbox checked={saveToBook} onCheckedChange={(checked) => setSaveToBook(checked === true)} />
              {t("address.book.saveToBook")}
            </label>
          )}
        </>
      )}

      {submitError && <Alert tone="error">{t(submitError)}</Alert>}
      <div>
        <Button
          type="submit"
          size="lg"
          loading={savingGuest || savingCustomer}
          loadingLabel={t("common.loading")}
        >
          {t("checkout.saveAddress")}
        </Button>
      </div>
    </form>
  );
}
