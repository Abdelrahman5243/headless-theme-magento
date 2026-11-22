import type { AddressConfig, AddressValues } from "../types";

/** Read-only address block (address book, checkout saved-address choice). */
export function AddressSummary({ values, config }: { values: AddressValues; config: AddressConfig }) {
  const country = config.countries.find((c) => c.code === values.country);
  const region = country?.regions.find((r) => String(r.id) === values.region)?.name;
  const details = [values.building, values.floor, values.apartment].filter(Boolean).join(" / ");
  return (
    <address className="not-italic">
      {values.firstname} {values.lastname}
      <br />
      {values.street}
      {details && ` (${details})`}
      {values.landmark && (
        <>
          <br />
          {values.landmark}
        </>
      )}
      <br />
      {[values.city, region, country?.name].filter(Boolean).join(", ")}
      <br />
      <bdi>{values.telephone}</bdi>
    </address>
  );
}
