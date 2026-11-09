import { graphql } from "@/lib/graphql/generated";

/** Server-only usage (cart session). Selecting `id` is fine here. */
export const CreateGuestCartMutation = graphql(`
  mutation CreateGuestCart {
    createGuestCart {
      cart {
        id
      }
    }
  }
`);
