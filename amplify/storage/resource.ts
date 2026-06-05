import { defineStorage } from '@aws-amplify/backend';

/**
 * S3 bucket for receipt/photo uploads. Reproduces the original "private"
 * access level: objects live under `private/{identityId}/...` and only the
 * owning identity can read/write/delete them.
 */
export const storage = defineStorage({
  name: 'amplifyPhotos',
  access: (allow) => ({
    'private/{entity_id}/*': [
      allow.entity('identity').to(['read', 'write', 'delete']),
    ],
  }),
});
