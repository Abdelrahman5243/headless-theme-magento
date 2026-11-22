"use client";

import { useState, type FormEvent } from "react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { SelectField } from "@/components/ui/select-field";
import { TextField } from "@/components/ui/text-field";
import { errorMessageKey } from "@/lib/errors/messages";
import type { CheckoutCartFieldsFragment } from "@/lib/graphql/generated/graphql";
import { useTranslations } from "next-intl";
import type { MessageKey } from "@/i18n/types";
import { useSetShippingDetails } from "../hooks/use-checkout";
import type { CheckoutConfig } from "../types";
import { validateAddress, type AddressErrors, type AddressValues } from "../validation";

type Props = { config: CheckoutConfig; cart: CheckoutCartFieldsFragment };

function initialValues(cart: Props["cart"], config: CheckoutConfig): AddressValues {
  const address = cart.shipping_addresses[0];
  const fallbackCountry = config.countries.some((c) => c.code === config.defaultCountry)
    ? config.defaultCountry!
    : (config.countries[0]?.code ?? "");
  return {
    email: cart.email ?? "",
    firstname: address?.firstname ?? "",
    lastname: address?.lastname ?? "",
    telephone: address?.telephone ?? "",
    street: address?.street?.filter(Boolean).join(", ") ?? "",
    city: address?.city ?? "",
    country: address?.country.code ?? fallbackCountry,
    region: address?.region?.region_id ? String(address.region.region_id) : "",
    postcode: address?.postcode ?? "",
  };
}

export function ShippingAddressForm({ config, cart }: Props) {
  const t = useTranslations();
  const { setShippingDetails, loading } = useSetShippingDetails();
  const [values, setValues] = useState(() => initialValues(cart, config));
  const [errors, setErrors] = useState<AddressErrors>({});
  const [submitError, setSubmitError] = useState<MessageKey | null>(null);

  const regions = config.countries.find((c) => c.code === values.country)?.regions ?? [];

  function update(field: keyof AddressValues, value: string) {
    setValues((current) => ({
      ...current,
      [field]: value,
      // Regions belong to a country.
      ...(field === "country" ? { region: "" } : {}),
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError(null);
    const found = validateAddress(values, config);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    try {
      await setShippingDetails(values.email.trim(), {
        firstname: values.firstname.trim(),
        lastname: values.lastname.trim(),
        telephone: values.telephone.trim(),
        street: [values.street.trim()],
        city: values.city.trim(),
        country_code: values.country,
        region_id: values.region ? Number(values.region) : undefined,
        postcode: values.postcode.trim() || undefined,
        save_in_address_book: false,
      });
    } catch (error) {
      setSubmitError(errorMessageKey(error));
    }
  }

  const field = (name: keyof AddressValues) => ({
    name,
    value: values[name],
    error: errors[name] ? t(errors[name]) : undefined,
  });

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <h2 className="text-lg font-semibold">{t("checkout.contact")}</h2>
      <TextField
        {...field("email")}
        label={t("checkout.email")}
        type="email"
        autoComplete="email"
        dir="ltr"
        onChange={(e) => update("email", e.target.value)}
      />

      <h2 className="text-lg font-semibold">{t("checkout.shippingAddress")}</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          {...field("firstname")}
          label={t("checkout.firstname")}
          autoComplete="given-name"
          onChange={(e) => update("firstname", e.target.value)}
        />
        <TextField
          {...field("lastname")}
          label={t("checkout.lastname")}
          autoComplete="family-name"
          onChange={(e) => update("lastname", e.target.value)}
        />
      </div>
      <TextField
        {...field("telephone")}
        label={t("checkout.telephone")}
        type="tel"
        autoComplete="tel"
        dir="ltr"
        onChange={(e) => update("telephone", e.target.value)}
      />
      <TextField
        {...field("street")}
        label={t("checkout.street")}
        autoComplete="street-address"
        onChange={(e) => update("street", e.target.value)}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField
          {...field("country")}
          label={t("checkout.country")}
          autoComplete="country"
          options={config.countries.map((c) => ({ value: c.code, label: c.name }))}
          onChange={(e) => update("country", e.target.value)}
        />
        {regions.length > 0 && (
          <SelectField
            {...field("region")}
            label={t("checkout.region")}
            placeholder={t("checkout.selectOption")}
            options={regions.map((r) => ({ value: String(r.id), label: r.name }))}
            onChange={(e) => update("region", e.target.value)}
          />
        )}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          {...field("city")}
          label={t("checkout.city")}
          autoComplete="address-level2"
          onChange={(e) => update("city", e.target.value)}
        />
        <TextField
          {...field("postcode")}
          label={t("checkout.postcode")}
          autoComplete="postal-code"
          dir="ltr"
          onChange={(e) => update("postcode", e.target.value)}
        />
      </div>

      {submitError && <Alert tone="error">{t(submitError)}</Alert>}
      <div>
        <Button type="submit" loading={loading} loadingLabel={t("common.loading")}>
          {t("checkout.saveAddress")}
        </Button>
      </div>
    </form>
  );
}
