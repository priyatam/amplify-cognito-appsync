import { defineBackend } from '@aws-amplify/backend';
import { auth } from './auth/resource';
import { data } from './data/resource';
import { storage } from './storage/resource';

/**
 * Gen 2 backend definition. Deployed with `npx ampx sandbox`, which generates
 * `amplify_outputs.json` at the project root for the frontend to consume.
 */
defineBackend({
  auth,
  data,
  storage,
});
