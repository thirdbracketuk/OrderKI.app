import type { Access } from 'payload'

import { checkRole } from '@/access/utilities'

/**
 * Access control that allows both superâ€‘admins ("admin" role) and store
 * administrators ("storeâ€‘admin" role) to perform the operation.  Returns
 * `false` if no user is present.  Use this helper on collections where
 * tenantâ€‘specific admins should be able to create, update, or delete
 * documents within their tenant but customers should not.
 */
export const adminOrStoreAdmin: Access = ({ req: { user } }) => {
  if (user) {
    return checkRole(['admin', 'store-admin'], user)
  }

  return false
}
