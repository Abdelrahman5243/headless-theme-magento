import { graphql } from "@/lib/graphql/generated";

/* Client documents (Apollo via proxy; the token is added server-side). */

export const UpdateCustomerNameMutation = graphql(`
  mutation UpdateCustomerName($firstname: String!, $lastname: String!) {
    updateCustomerV2(input: { firstname: $firstname, lastname: $lastname }) {
      customer {
        firstname
        lastname
      }
    }
  }
`);

export const ChangeCustomerPasswordMutation = graphql(`
  mutation ChangeCustomerPassword($currentPassword: String!, $newPassword: String!) {
    changeCustomerPassword(currentPassword: $currentPassword, newPassword: $newPassword) {
      email
    }
  }
`);
