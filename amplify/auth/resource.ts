import { defineAuth } from '@aws-amplify/backend';

/**
 * Cognito User Pool + Identity Pool. Mirrors the original sample's email-based
 * sign-up / sign-in flow (previously gated by `withAuthenticator`).
 */
export const auth = defineAuth({
  loginWith: {
    email: true,
  },
});
