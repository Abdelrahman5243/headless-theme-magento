import { graphql } from "@/lib/graphql/generated";

/* Server-only documents (Server Actions); tokens and cart IDs stay server-side. */

export const GenerateCustomerTokenMutation = graphql(`
  mutation GenerateCustomerToken($email: String!, $password: String!) {
    generateCustomerToken(email: $email, password: $password) {
      token
    }
  }
`);

export const RevokeCustomerTokenMutation = graphql(`
  mutation RevokeCustomerToken {
    revokeCustomerToken {
      result
    }
  }
`);

export const CreateCustomerMutation = graphql(`
  mutation CreateCustomer($input: CustomerCreateInput!) {
    createCustomerV2(input: $input) {
      customer {
        email
      }
    }
  }
`);

export const IsEmailAvailableQuery = graphql(`
  query IsEmailAvailable($email: String!) {
    isEmailAvailable(email: $email) {
      is_email_available
    }
  }
`);

export const CustomerCartIdQuery = graphql(`
  query CustomerCartId {
    customerCart {
      id
    }
  }
`);

export const MergeCartsMutation = graphql(`
  mutation MergeCarts($source: String!, $destination: String!) {
    mergeCarts(source_cart_id: $source, destination_cart_id: $destination) {
      total_quantity
    }
  }
`);

/** Password rules configured in Magento (used for client-side hints). */
export const PasswordRulesQuery = graphql(`
  query PasswordRules {
    storeConfig {
      minimum_password_length
      required_character_classes_number
    }
  }
`);

export const RequestPasswordResetMutation = graphql(`
  mutation RequestPasswordReset($email: String!) {
    requestPasswordResetEmail(email: $email)
  }
`);

export const ResetPasswordMutation = graphql(`
  mutation ResetPassword($email: String!, $token: String!, $password: String!) {
    resetPassword(email: $email, resetPasswordToken: $token, newPassword: $password)
  }
`);
