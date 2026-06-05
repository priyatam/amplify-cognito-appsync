import { type ClientSchema, a, defineData } from '@aws-amplify/backend';

/**
 * Data model ported from the original AppSync `schema.graphql` / GraphQL ops
 * (QueryListPictures + MutationCreatePicture).
 *
 * `allow.owner()` reproduces the "private to each user" behavior: a signed-in
 * user can only read/write their own Picture records. An implicit `owner`
 * field is managed automatically by Amplify.
 */
const schema = a.schema({
  S3Object: a.customType({
    bucket: a.string(),
    region: a.string(),
    key: a.string(),
  }),

  Picture: a
    .model({
      name: a.string().required(),
      visibility: a.string(),
      file: a.ref('S3Object'),
    })
    .authorization((allow) => [allow.owner()]),
});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: 'userPool',
  },
});
