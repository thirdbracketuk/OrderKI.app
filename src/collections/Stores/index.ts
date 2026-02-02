// import type { CollectionConfig } from 'payload'

// /**
//  * The Stores collection represents each tenant in a multi‑tenant setup.
//  *
//  * Each store has a human‑friendly name, a slug for querying, and a domain
//  * used to map incoming requests to the appropriate tenant.  This
//  * collection will be registered as the `tenantsSlug` in the
//  * multi‑tenant plugin configuration.  Only authenticated administrators
//  * are allowed to create, update or delete stores.  Read access is
//  * public so that middleware and frontend code can look up tenants by
//  * domain.
//  */
// export const Stores: CollectionConfig = {
//   slug: 'stores',
//   access: {
//     // Allow anyone to read store information so middleware can look up the
//     // current tenant based on the domain.  Exposing this basic data is
//     // considered safe because it does not include sensitive information.
//     read: () => true,
//     // Only authenticated users with the `admin` role can create stores.
//     create: ({ req }) => {
//       const user = req.user
//       return Boolean(user && Array.isArray(user.roles) && user.roles.includes('admin'))
//     },
//     // Only authenticated users with the `admin` role can update stores.
//     update: ({ req }) => {
//       const user = req.user
//       return Boolean(user && Array.isArray(user.roles) && user.roles.includes('admin'))
//     },
//     // Only authenticated users with the `admin` role can delete stores.
//     delete: ({ req }) => {
//       const user = req.user
//       return Boolean(user && Array.isArray(user.roles) && user.roles.includes('admin'))
//     },
//   },
//   admin: {
//     useAsTitle: 'name',
//     group: 'Multi‑Tenant',
//     description: 'Define and manage the stores (tenants) available in your ecommerce application.',
//   },
//   fields: [
//     {
//       name: 'name',
//       type: 'text',
//       required: true,
//     },
//     {
//       name: 'slug',
//       type: 'text',
//       required: true,
//       index: true,
//     },
//     {
//       name: 'domain',
//       type: 'text',
//       required: true,
//       unique: true,
//       admin: {
//         description: 'The domain used to serve this store (e.g. store‑example.com).',
//       },
//     },
//     {
//       name: 'logo',
//       type: 'upload',
//       relationTo: 'media',
//       required: false,
//     },
//     {
//       name: 'tagline',
//       type: 'text',
//       admin: {
//         description: 'Optional tagline or slogan for the store.',
//       },
//     },
//   ],
// }

import type { CollectionConfig } from 'payload'

/**
 * The Stores collection represents each tenant in a multi‑tenant setup.
 *
 * Each store has a human‑friendly name, a slug for querying, and a domain
 * used to map incoming requests to the appropriate tenant.  This
 * collection will be registered as the `tenantsSlug` in the
 * multi‑tenant plugin configuration.  Only authenticated administrators
 * are allowed to create, update or delete stores.  Read access is
 * public so that middleware and frontend code can look up tenants by
 * domain.
 */
export const Stores: CollectionConfig = {
  slug: 'stores',
  access: {
    // Allow anyone to read store information so middleware can look up the
    // current tenant based on the domain.  Exposing this basic data is
    // considered safe because it does not include sensitive information.
    read: () => true,
    // Only authenticated users with the `admin` role can create stores.
    create: ({ req }) => {
      const user = req.user
      return Boolean(user && Array.isArray(user.roles) && user.roles.includes('admin'))
    },
    // Only authenticated users with the `admin` role can update stores.
    update: ({ req }) => {
      const user = req.user
      return Boolean(user && Array.isArray(user.roles) && user.roles.includes('admin'))
    },
    // Only authenticated users with the `admin` role can delete stores.
    delete: ({ req }) => {
      const user = req.user
      return Boolean(user && Array.isArray(user.roles) && user.roles.includes('admin'))
    },
  },
  admin: {
    useAsTitle: 'name',
    group: 'Multi‑Tenant',
    description: 'Define and manage the stores (tenants) available in your ecommerce application.',
    // Hide the Stores collection from all users except the super‑admin.  Store
    // administrators and customers should not see the list of tenants in the
    // admin sidebar.  This does not affect API access, which is governed by
    // the access functions above.
    hidden: ({ user }) => {
      return !(user && Array.isArray(user.roles) && user.roles.includes('admin'))
    },
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      index: true,
    },
    {
      name: 'domain',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        description: 'The domain used to serve this store (e.g. store‑example.com).',
      },
    },
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
      required: false,
    },
    {
      name: 'tagline',
      type: 'text',
      admin: {
        description: 'Optional tagline or slogan for the store.',
      },
    },
  ],
}
