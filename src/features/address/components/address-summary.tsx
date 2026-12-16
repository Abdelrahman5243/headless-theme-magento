import type { AddressConfig, AddressValues } from "../types";

/** Read-only address block (address book, checkout saved-address choice). */
export function AddressSummary({ values, config }: { values: AddressValues; config: AddressConfig }) {
  const country = config.countries.find((c) => c.code === values.country);
  const region = country?.regions.find((r) => String(r.id) === values.region)?.name;
  return (
    <address className="not-italic">
      {values.firstname} {values.lastname}
      <br />
      {values.street}
      {values.streetDetails && (
        <>
          <br />
          {values.streetDetails}
        </>
      )}
      <br />
      {[values.city, region, country?.name].filter(Boolean).join(", ")}
      <br />
      <bdi>{values.telephone}</bdi>
    </address>
  );
}
