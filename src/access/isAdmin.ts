// import type { Access } from 'payload'

// import { checkRole } from '@/access/utilities'

// /**
//  * Atomic access checker that verifies if the user has the admin role.
//  *
//  * @returns true if user is an admin, false otherwise
//  */
// export const isAdmin: Access = ({ req }) => {
//   if (req.user) {
//     return checkRole(['admin'], req.user)
//   }

//   return false
// }

import type { Access } from 'payload'

import { checkRole } from '@/access/utilities'

/**
 * Atomic access checker that verifies if the user has the admin role.
 *
 * @returns true if user is an admin, false otherwise
 */
export const isAdmin: Access = ({ req }) => {
  if (req.user) {
    // Treat both the super‑admin role (`admin`) and the store administrator
    // role (`store‑admin`) as admin.  This grants store admins the same
    // privileges as the super‑admin when interacting with the ecommerce
    // collections, while other parts of the system may still use the
    // `adminOnly` access control to restrict certain actions.
    return checkRole(['admin', 'store-admin'], req.user)
  }

  return false
}
