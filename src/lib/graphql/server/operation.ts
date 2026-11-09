import "server-only";
import { getOperationAST, Kind, parse, type OperationDefinitionNode } from "graphql";

/** Parses a request's operation. Returns null for invalid documents. */
export function getOperation(
  query: string,
  operationName?: string | null,
): OperationDefinitionNode | null {
  try {
    return getOperationAST(parse(query), operationName ?? undefined) ?? null;
  } catch {
    return null;
  }
}

/** `{ field: null }` for each root field — a valid "nothing here" response. */
export function nullRootFields(
  operation: OperationDefinitionNode,
): Record<string, null> {
  return Object.fromEntries(
    operation.selectionSet.selections
      .filter((s) => s.kind === Kind.FIELD)
      .map((field) => [(field.alias ?? field.name).value, null]),
  );
}
