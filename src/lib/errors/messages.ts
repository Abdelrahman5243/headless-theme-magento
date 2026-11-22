import type { MessageKey } from "@/i18n/types";
import {
  classifyGraphQLErrors,
  isMagentoError,
  type GraphQLErrorItem,
  type MagentoErrorKind,
} from "./index";

function hasGraphQLErrors(
  error: unknown,
): error is { errors: readonly GraphQLErrorItem[] } {
  return (
    typeof error === "object" &&
    error !== null &&
    Array.isArray((error as { errors?: unknown }).errors)
  );
}

/**
 * Classifies any thrown value: MagentoError (server), Apollo's
 * CombinedGraphQLErrors (duck-typed, no Apollo import) or anything else.
 */
export function getErrorKind(error: unknown): MagentoErrorKind | "unknown" {
  if (isMagentoError(error)) return error.kind;
  if (hasGraphQLErrors(error)) return classifyGraphQLErrors(error.errors);
  if (error instanceof TypeError) return "network";
  return "unknown";
}

/** The single mapping from error kind to user-facing message. */
export function errorMessageKey(error: unknown): MessageKey {
  switch (getErrorKind(error)) {
    case "network":
    case "http":
      return "errors.network";
    case "authentication":
      return "errors.authentication";
    default:
      return "errors.generic";
  }
}
