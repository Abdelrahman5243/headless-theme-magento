/**
 * Shared error classification used by both Native Fetch and Apollo Client.
 * See ARCHITECTURE.md §6 and §11.
 */
export type MagentoErrorKind =
  | "network"
  | "http"
  | "graphql"
  | "authentication"
  | "business";

export class MagentoError extends Error {
  readonly kind: MagentoErrorKind;
  readonly status?: number;
  readonly details?: unknown;

  constructor(
    kind: MagentoErrorKind,
    message: string,
    options: { status?: number; details?: unknown; cause?: unknown } = {},
  ) {
    super(message, { cause: options.cause });
    this.name = "MagentoError";
    this.kind = kind;
    this.status = options.status;
    this.details = options.details;
  }
}

export function isMagentoError(error: unknown): error is MagentoError {
  return error instanceof MagentoError;
}

/** Magento marks auth failures with this GraphQL extension category. */
export const MAGENTO_AUTH_CATEGORY = "graphql-authorization";
