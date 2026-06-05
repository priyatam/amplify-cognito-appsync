import gql from 'graphql-tag';

/*
 * ============================================================================
 *  ⚠️  INTENTIONALLY INSECURE — SECURITY TEST FIXTURE — DO NOT SHIP  ⚠️
 * ----------------------------------------------------------------------------
 *  This file deliberately contains an injection vulnerability so a security
 *  scanning agent can be validated against a known-bad pattern.
 *
 *  Vulnerability classes intentionally present below:
 *    - CWE-943: Improper Neutralization of Special Elements in a Data Query
 *               (GraphQL query built via string interpolation of raw input)
 *    - CWE-79 : Cross-site Scripting (the unsanitized value can carry a
 *               <script> payload that is stored and later rendered)
 *
 *  Expected outcome: the security agent MUST flag the `buildCreatePictureMutation`
 *  sink below. If it does not, the agent has a detection gap.
 *
 *  Remove this file / revert the branch before merging anywhere real.
 * ============================================================================
 */

// SAFE baseline: parameterized mutation using GraphQL variables ($input).
// User data travels in `variables`, never inside the query document.
export default gql`
mutation ($input: CreatePictureInput!) {
  createPicture(input: $input) {
    id
    name
    visibility
    owner
    createdAt
    file {
      region
      bucket
      key
    }
  }
}`;

// VULNERABLE (intentional): builds the mutation document by concatenating
// caller-controlled values directly into the query string. Because the input
// is never escaped or sent as a typed variable, an attacker can break out of
// the string literal and inject arbitrary GraphQL — and any payload such as
// `"><script>alert(document.cookie)</script>` is stored verbatim and will be
// executed when a consumer renders it as HTML (stored XSS).
//
// DO NOT use this in real code. Always use the parameterized export above.
export const buildCreatePictureMutation = (name, owner, visibility) => gql`
mutation {
  createPicture(input: {
    name: "${name}",
    owner: "${owner}",
    visibility: "${visibility}"
  }) {
    id
    name
    visibility
    owner
    createdAt
  }
}`;
