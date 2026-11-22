"use client";

import { useTranslations } from "next-intl";
import { SelectField } from "@/components/ui/select-field";
import { TextField } from "@/components/ui/text-field";
import type { AddressConfig, AddressValues } from "../types";
import type { AddressErrors } from "../validation";

type Props = {
  config: AddressConfig;
  values: AddressValues;
  errors: AddressErrors;
  onChange: (values: AddressValues) => void;
  /** Prefix for input ids, so two address forms can coexist on a page. */
  idPrefix?: string;
};

/** The one address form (checkout + address book); the parent owns state. */
export function AddressFields({ config, values, errors, onChange, idPrefix = "address" }: Props) {
  const t = useTranslations("address");
  const tRoot = useTranslations();
  const regions = config.countries.find((c) => c.code === values.country)?.regions ?? [];

  function update(field: keyof AddressValues, value: string) {
    onChange({
      ...values,
      [field]: value,
      // Regions belong to a country.
      ...(field === "country" ? { region: "" } : {}),
    });
  }

  const field = (name: keyof AddressValues) => ({
    id: `${idPrefix}-${name}`,
    name,
    value: values[name],
    error: errors[name] ? tRoot(errors[name]) : undefined,
  });
  const text = (name: keyof AddressValues) => ({
    ...field(name),
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => update(name, e.target.value),
  });

  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField {...text("firstname")} label={t("firstname")} autoComplete="given-name" />
        <TextField {...text("lastname")} label={t("lastname")} autoComplete="family-name" />
      </div>
      <TextField {...text("telephone")} label={t("telephone")} type="tel" autoComplete="tel" dir="ltr" />
      <TextField {...text("street")} label={t("street")} autoComplete="address-line1" />
      <div className="grid gap-4 sm:grid-cols-3">
        <TextField {...text("building")} label={t("building")} />
        <TextField {...text("floor")} label={t("floor")} />
        <TextField {...text("apartment")} label={t("apartment")} />
      </div>
      <TextField {...text("landmark")} label={t("landmark")} />
      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField
          {...field("country")}
          label={t("country")}
          autoComplete="country"
          options={config.countries.map((c) => ({ value: c.code, label: c.name }))}
          onChange={(e) => update("country", e.target.value)}
        />
        {regions.length > 0 && (
          <SelectField
            {...field("region")}
            label={t("region")}
            placeholder={t("selectOption")}
            options={regions.map((r) => ({ value: String(r.id), label: r.name }))}
            onChange={(e) => update("region", e.target.value)}
          />
        )}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField {...text("city")} label={t("city")} autoComplete="address-level2" />
        <TextField {...text("postcode")} label={t("postcode")} autoComplete="postal-code" dir="ltr" />
      </div>
    </div>
  );
}
