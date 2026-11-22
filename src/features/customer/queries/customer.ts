import { graphql } from "@/lib/graphql/generated";

/** `customer` is null when signed out (the proxy short-circuits it). */
export const CustomerSummaryQuery = graphql(`
  query CustomerSummary {
    customer {
      firstname
    }
  }
`);

export const CustomerAccountQuery = graphql(`
  query CustomerAccount {
    customer {
      firstname
      lastname
      email
      orders(pageSize: 10, sort: { sort_field: CREATED_AT, sort_direction: DESC }) {
        items {
          id
          number
          order_date
          status
          total {
            grand_total {
              value
              currency
            }
          }
        }
      }
    }
  }
`);
