/** Client-safe API. `getAddressConfig` is imported from ./services (server). */
export { AddressFields } from "./components/address-fields";
export { AddressSummary } from "./components/address-summary";
export {
  emptyAddress,
  fromCustomerAddress,
  toCartAddressInput,
  toCustomerAddressInput,
} from "./mappers";
export type { AddressConfig, AddressCountry, AddressValues } from "./types";
export { validateAddress, type AddressErrors } from "./validation";
