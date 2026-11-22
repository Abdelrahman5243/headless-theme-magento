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

/** Values of `extensions.category` that Magento puts on GraphQL errors. */
export const MAGENTO_ERROR_CATEGORY = {
  authorization: "graphql-authorization",
  /** Wrong credentials on sign-in. */
  authentication: "graphql-authentication",
  input: "graphql-input",
  noSuchEntity: "graphql-no-such-entity",
} as const;

export type GraphQLErrorItem = {
  message: string;
  extensions?: { category?: string };
};

export class MagentoError extends Error {
  readonly kind: MagentoErrorKind;
  readonly status?: number;
  readonly graphqlErrors: GraphQLErrorItem[];

  constructor(
    kind: MagentoErrorKind,
    message: string,
    options: {
      status?: number;
      graphqlErrors?: GraphQLErrorItem[];
      cause?: unknown;
    } = {},
  ) {
    super(message, { cause: options.cause });
    this.name = "MagentoError";
    this.kind = kind;
    this.status = options.status;
    this.graphqlErrors = options.graphqlErrors ?? [];
  }

  hasCategory(category: string): boolean {
    return this.graphqlErrors.some((e) => e.extensions?.category === category);
  }
}

/** Single classification rule for GraphQL errors (server fetch and Apollo). */
export function classifyGraphQLErrors(
  errors: readonly GraphQLErrorItem[],
): Extract<MagentoErrorKind, "graphql" | "authentication"> {
  return errors.some(
    (e) => e.extensions?.category === MAGENTO_ERROR_CATEGORY.authorization,
  )
    ? "authentication"
    : "graphql";
}

export function isMagentoError(error: unknown): error is MagentoError {
  return error instanceof MagentoError;
}
