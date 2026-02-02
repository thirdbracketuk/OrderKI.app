// import type { Access } from 'payload'

// import { checkRole } from '@/access/utilities'

// export const adminOrPublishedStatus: Access = ({ req: { user } }) => {
//   if (user && checkRole(['admin'], user)) {
//     return true
//   }

//   return {
//     _status: {
//       equals: 'published',
//     },
//   }
// }

import type { Access } from 'payload'

import { checkRole } from '@/access/utilities'

export const adminOrPublishedStatus: Access = ({ req: { user } }) => {
  // Allow both super admins and store admins to bypass published status
  if (user && checkRole(['admin', 'store-admin'], user)) {
    return true
  }

  // All other users may only read published documents
  return {
    _status: {
      equals: 'published',
    },
  }
}
