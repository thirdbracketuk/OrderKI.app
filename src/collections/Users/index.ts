// import type { CollectionConfig } from 'payload'

// import { adminOnly } from '@/access/adminOnly'
// import { adminOnlyFieldAccess } from '@/access/adminOnlyFieldAccess'
// import { publicAccess } from '@/access/publicAccess'
// import { adminOrSelf } from '@/access/adminOrSelf'
// import { checkRole } from '@/access/utilities'

// import { ensureFirstUserIsAdmin } from './hooks/ensureFirstUserIsAdmin'

// export const Users: CollectionConfig = {
//   slug: 'users',
//   access: {
//     admin: ({ req: { user } }) => checkRole(['admin'], user),
//     create: publicAccess,
//     delete: adminOnly,
//     read: adminOrSelf,
//     update: adminOrSelf,
//   },
//   admin: {
//     group: 'Users',
//     defaultColumns: ['name', 'email', 'roles'],
//     useAsTitle: 'name',
//   },
//   auth: {
//     tokenExpiration: 1209600,
//   },
//   fields: [
//     {
//       name: 'name',
//       type: 'text',
//     },
//     {
//       name: 'roles',
//       type: 'select',
//       access: {
//         create: adminOnlyFieldAccess,
//         read: adminOnlyFieldAccess,
//         update: adminOnlyFieldAccess,
//       },
//       defaultValue: ['customer'],
//       hasMany: true,
//       hooks: {
//         beforeChange: [ensureFirstUserIsAdmin],
//       },
//       options: [
//         {
//           label: 'admin',
//           value: 'admin',
//         },
//         {
//           label: 'customer',
//           value: 'customer',
//         },
//       ],
//     },
//     {
//       name: 'orders',
//       type: 'join',
//       collection: 'orders',
//       on: 'customer',
//       admin: {
//         allowCreate: false,
//         defaultColumns: ['id', 'createdAt', 'total', 'currency', 'items'],
//       },
//     },
//     {
//       name: 'cart',
//       type: 'join',
//       collection: 'carts',
//       on: 'customer',
//       admin: {
//         allowCreate: false,
//         defaultColumns: ['id', 'createdAt', 'total', 'currency', 'items'],
//       },
//     },
//     {
//       name: 'addresses',
//       type: 'join',
//       collection: 'addresses',
//       on: 'customer',
//       admin: {
//         allowCreate: false,
//         defaultColumns: ['id'],
//       },
//     },
//   ],
// }

import type { CollectionConfig } from 'payload'

import { adminOnly } from '@/access/adminOnly'
import { adminOnlyFieldAccess } from '@/access/adminOnlyFieldAccess'
import { publicAccess } from '@/access/publicAccess'
import { adminOrSelf } from '@/access/adminOrSelf'

import { ensureFirstUserIsAdmin } from './hooks/ensureFirstUserIsAdmin'

export const Users: CollectionConfig = {
  slug: 'users',
  access: {
    // Allow both super‑admins ("admin" role) and store admins ("store‑admin" role)
    // to access the admin panel.  Customers will be restricted from the admin
    // entirely.  This determines whether the admin UI loads for the user.
    admin: ({ req: { user } }) => {
      return Boolean(
        user &&
        Array.isArray(user.roles) &&
        (user.roles.includes('admin') || user.roles.includes('store-admin')),
      )
    },
    create: publicAccess,
    // Only the super‑admin can delete users.  Store admins cannot delete other
    // accounts; they can only manage their own account via the `adminOrSelf`
    // access function below.
    delete: adminOnly,
    read: adminOrSelf,
    update: adminOrSelf,
  },
  admin: {
    group: 'Users',
    defaultColumns: ['name', 'email', 'roles'],
    useAsTitle: 'name',
  },
  auth: {
    tokenExpiration: 1209600,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
    },
    {
      name: 'roles',
      type: 'select',
      access: {
        create: adminOnlyFieldAccess,
        read: adminOnlyFieldAccess,
        update: adminOnlyFieldAccess,
      },
      defaultValue: ['customer'],
      hasMany: true,
      hooks: {
        beforeChange: [ensureFirstUserIsAdmin],
      },
      options: [
        {
          label: 'admin',
          value: 'admin',
        },
        {
          label: 'store admin',
          value: 'store-admin',
        },
        {
          label: 'customer',
          value: 'customer',
        },
      ],
    },
    {
      name: 'orders',
      type: 'join',
      collection: 'orders',
      on: 'customer',
      admin: {
        allowCreate: false,
        defaultColumns: ['id', 'createdAt', 'total', 'currency', 'items'],
      },
    },
    {
      name: 'cart',
      type: 'join',
      collection: 'carts',
      on: 'customer',
      admin: {
        allowCreate: false,
        defaultColumns: ['id', 'createdAt', 'total', 'currency', 'items'],
      },
    },
    {
      name: 'addresses',
      type: 'join',
      collection: 'addresses',
      on: 'customer',
      admin: {
        allowCreate: false,
        defaultColumns: ['id'],
      },
    },
  ],
}
