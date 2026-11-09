import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { CART_SESSION_ID } from "@/features/cart/constants";
import {
  clearCartId,
  createCartId,
  getCartId,
} from "@/features/cart/services/cart-session";
import { isLocale, type Locale } from "@/lib/config/store";
import { isMagentoError, MAGENTO_ERROR_CATEGORY } from "@/lib/errors";
import {
  executeMagento,
  type GraphQLResponse,
} from "@/lib/graphql/server/magento-fetch";
import { getOperation, nullRootFields } from "@/lib/graphql/server/operation";

/**
 * Browser -> Magento GraphQL proxy used by Apollo Client.
 * - Resolves the Store header from `X-Locale` (central mapping).
 * - Injects the cart ID from an httpOnly cookie in place of CART_SESSION_ID.
 * - Creates a guest cart lazily (mutations only) and recovers expired carts.
 */

const requestSchema = z.object({
  query: z.string().min(1),
  variables: z.record(z.string(), z.unknown()).optional(),
  operationName: z.string().nullish(),
});

function graphqlError(message: string, status: number) {
  return NextResponse.json({ errors: [{ message }] }, { status });
}

function hasNoSuchEntity(result: GraphQLResponse) {
  return (result.errors ?? []).some(
    (e) => e.extensions?.category === MAGENTO_ERROR_CATEGORY.noSuchEntity,
  );
}

const CART_EXISTS_QUERY = "query CartExists($cartId: String!) { cart(cart_id: $cartId) { total_quantity } }";

/**
 * "No such entity" also covers e.g. an unknown cart item, so confirm the cart
 * itself is gone before discarding it. Locale-independent (no message parsing).
 */
async function isCartGone(cartId: string, locale: Locale) {
  const check = await executeMagento({
    query: CART_EXISTS_QUERY,
    variables: { cartId },
    locale,
  });
  return hasNoSuchEntity(check);
}

export async function POST(request: NextRequest) {
  // JSON-only requests force a CORS preflight cross-origin (CSRF guard,
  // together with the SameSite=Lax cart cookie).
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return graphqlError("Unsupported content type", 415);
  }

  const locale = request.headers.get("x-locale") ?? "";
  if (!isLocale(locale)) return graphqlError("Unsupported locale", 400);

  const parsed = requestSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return graphqlError("Invalid GraphQL request", 400);

  const { query, variables, operationName } = parsed.data;
  const operation = getOperation(query, operationName);
  if (!operation) return graphqlError("Invalid GraphQL document", 400);

  try {
    const run = (vars = variables) =>
      executeMagento({ query, variables: vars, operationName, locale });

    if (variables?.cartId !== CART_SESSION_ID) {
      return NextResponse.json(await run());
    }

    const isMutation = operation.operation === "mutation";
    const runWithCart = (cartId: string) => run({ ...variables, cartId });
    const empty = () => NextResponse.json({ data: nullRootFields(operation) });

    // Queries never create carts; an absent cart is simply `null`.
    let cartId = await getCartId();
    if (!cartId) {
      if (!isMutation) return empty();
      cartId = await createCartId(locale);
    }

    let result = await runWithCart(cartId);

    // Cart expired or was converted to an order: start over once.
    if (hasNoSuchEntity(result) && (await isCartGone(cartId, locale))) {
      await clearCartId();
      if (!isMutation) return empty();
      result = await runWithCart(await createCartId(locale));
    }

    return NextResponse.json(result);
  } catch (error) {
    // Never expose raw upstream details to the browser.
    if (isMagentoError(error)) console.error("[graphql-proxy]", error);
    else console.error("[graphql-proxy] unexpected", error);
    return graphqlError("Service unavailable", 502);
  }
}
