// import { slugField } from 'payload'
// import type { CollectionConfig, TextField } from 'payload'

// export const Categories: CollectionConfig = {
//   slug: 'categories',
//   access: {
//     read: () => true,
//   },
//   admin: {
//     useAsTitle: 'title',
//     group: 'Content',
//   },
//   fields: [
//     {
//       name: 'title',
//       type: 'text',
//       required: true,
//     },
//     slugField({
//       position: undefined,
//       // Disable the global unique constraint on the slug so that each
//       // tenant can have its own category with the same slug.  The
//       // multi‑tenant plugin will enforce uniqueness per tenant via the
//       // compound index defined below.
//       overrides: (field) => {
//         const slugTextField = field.fields[1] as TextField
//         slugTextField.unique = false
//         return field
//       },
//     }),
//   ],
//   // Add a compound index on `slug` and the automatically added `tenant`
//   // field to ensure that each tenant has unique slugs within their own
//   // scope while allowing the same slug across different tenants.
//   indexes: [
//     {
//       fields: ['slug', 'tenant'],
//       unique: true,
//     },
//   ],
// }

import { slugField } from 'payload'
import type { CollectionConfig, TextField } from 'payload'

import { adminOrStoreAdmin } from '@/access/adminOrStoreAdmin'

export const Categories: CollectionConfig = {
  slug: 'categories',
  access: {
    // Allow anyone to read categories, but restrict modifications to super admins and store admins.
    read: () => true,
    create: adminOrStoreAdmin,
    update: adminOrStoreAdmin,
    delete: adminOrStoreAdmin,
  },
  admin: {
    useAsTitle: 'title',
    group: 'Content',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    slugField({
      position: undefined,
      // Disable the global unique constraint on the slug so that each
      // tenant can have its own category with the same slug.  The
      // multi‑tenant plugin will enforce uniqueness per tenant via the
      // compound index defined below.
      overrides: (field) => {
        const slugTextField = field.fields[1] as TextField
        slugTextField.unique = false
        return field
      },
    }),
  ],
  // Add a compound index on `slug` and the automatically added `tenant`
  // field to ensure that each tenant has unique slugs within their own
  // scope while allowing the same slug across different tenants.
  indexes: [
    {
      fields: ['slug', 'tenant'],
      unique: true,
    },
  ],
}
