// import type { CollectionConfig } from 'payload'

// import { Banner } from '@/blocks/Banner/config'
// import { Carousel } from '@/blocks/Carousel/config'
// import { ThreeItemGrid } from '@/blocks/ThreeItemGrid/config'
// import { generatePreviewPath } from '@/utilities/generatePreviewPath'
// import { adminOnly } from '@/access/adminOnly'
// import { Archive } from '@/blocks/ArchiveBlock/config'
// import { CallToAction } from '@/blocks/CallToAction/config'
// import { Content } from '@/blocks/Content/config'
// import { FormBlock } from '@/blocks/Form/config'
// import { MediaBlock } from '@/blocks/MediaBlock/config'
// import { hero } from '@/fields/hero'
// import { slugField } from 'payload'
// import type { TextField } from 'payload'
// import type { TextField } from 'payload'
// import { adminOrPublishedStatus } from '@/access/adminOrPublishedStatus'
// import {
//   MetaDescriptionField,
//   MetaImageField,
//   MetaTitleField,
//   OverviewField,
//   PreviewField,
// } from '@payloadcms/plugin-seo/fields'
// import { revalidatePage, revalidateDelete } from './hooks/revalidatePage'

// export const Pages: CollectionConfig = {
//   slug: 'pages',
//   access: {
//     create: adminOnly,
//     delete: adminOnly,
//     read: adminOrPublishedStatus,
//     update: adminOnly,
//   },
//   admin: {
//     group: 'Content',
//     defaultColumns: ['title', 'slug', 'updatedAt'],
//     livePreview: {
//       url: ({ data, req }) =>
//         generatePreviewPath({
//           slug: data?.slug,
//           collection: 'pages',
//           req,
//         }),
//     },
//     preview: (data, { req }) =>
//       generatePreviewPath({
//         slug: data?.slug as string,
//         collection: 'pages',
//         req,
//       }),
//     useAsTitle: 'title',
//   },
//   fields: [
//     {
//       name: 'title',
//       type: 'text',
//       required: true,
//     },
//     {
//       name: 'publishedOn',
//       type: 'date',
//       admin: {
//         date: {
//           pickerAppearance: 'dayAndTime',
//         },
//         position: 'sidebar',
//       },
//       hooks: {
//         beforeChange: [
//           ({ siblingData, value }) => {
//             if (siblingData._status === 'published' && !value) {
//               return new Date()
//             }
//             return value
//           },
//         ],
//       },
//     },
//     {
//       type: 'tabs',
//       tabs: [
//         {
//           fields: [hero],
//           label: 'Hero',
//         },
//         {
//           fields: [
//             {
//               name: 'layout',
//               type: 'blocks',
//               blocks: [
//                 CallToAction,
//                 Content,
//                 MediaBlock,
//                 Archive,
//                 Carousel,
//                 ThreeItemGrid,
//                 Banner,
//                 FormBlock,
//               ],
//               required: true,
//             },
//           ],
//           label: 'Content',
//         },
//         {
//           name: 'meta',
//           label: 'SEO',
//           fields: [
//             OverviewField({
//               titlePath: 'meta.title',
//               descriptionPath: 'meta.description',
//               imagePath: 'meta.image',
//             }),
//             MetaTitleField({
//               hasGenerateFn: true,
//             }),
//             MetaImageField({
//               relationTo: 'media',
//             }),

//             MetaDescriptionField({}),
//             PreviewField({
//               // if the `generateUrl` function is configured
//               hasGenerateFn: true,

//               // field paths to match the target field for data
//               titlePath: 'meta.title',
//               descriptionPath: 'meta.description',
//             }),
//           ],
//         },
//       ],
//     },
//     slugField({
//       // Disable the global unique constraint on the slug so that each
//       // tenant can have pages with the same slug. The multi‑tenant
//       // plugin will enforce uniqueness per tenant via the compound
//       // index defined below.
//       overrides: (field) => {
//         const slugTextField = field.fields[1] as TextField
//         slugTextField.unique = false
//         return field
//       },
//     }),
//   ],
//   // Ensure slug uniqueness per tenant by adding a compound index on slug and tenant.
//   indexes: [
//     {
//       fields: ['slug', 'tenant'],
//       unique: true,
//     },
//   ],
//   hooks: {
//     afterChange: [revalidatePage],
//     afterDelete: [revalidateDelete],
//   },
//   versions: {
//     drafts: {
//       autosave: true,
//     },
//     maxPerDoc: 50,
//   },
// }

import type { CollectionConfig } from 'payload'

import { Banner } from '@/blocks/Banner/config'
import { Carousel } from '@/blocks/Carousel/config'
import { ThreeItemGrid } from '@/blocks/ThreeItemGrid/config'
import { generatePreviewPath } from '@/utilities/generatePreviewPath'
// import { adminOnly } from '@/access/adminOnly'
import { adminOrStoreAdmin } from '@/access/adminOrStoreAdmin'
import { Archive } from '@/blocks/ArchiveBlock/config'
import { CallToAction } from '@/blocks/CallToAction/config'
import { Content } from '@/blocks/Content/config'
import { FormBlock } from '@/blocks/Form/config'
import { MediaBlock } from '@/blocks/MediaBlock/config'
import { hero } from '@/fields/hero'
import { slugField } from 'payload'

import type { TextField } from 'payload'
import { adminOrPublishedStatus } from '@/access/adminOrPublishedStatus'
import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'
import { revalidatePage, revalidateDelete } from './hooks/revalidatePage'

export const Pages: CollectionConfig = {
  slug: 'pages',
  access: {
    // Allow store admins and super‑admins to create, update and delete pages.
    create: adminOrStoreAdmin,
    delete: adminOrStoreAdmin,
    // Anyone can read published pages; store‑admins and super‑admins may read drafts too
    read: adminOrPublishedStatus,
    update: adminOrStoreAdmin,
  },
  admin: {
    group: 'Content',
    defaultColumns: ['title', 'slug', 'updatedAt'],
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          slug: data?.slug,
          collection: 'pages',
          req,
        }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: 'pages',
        req,
      }),
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'publishedOn',
      type: 'date',
      admin: {
        date: {
          pickerAppearance: 'dayAndTime',
        },
        position: 'sidebar',
      },
      hooks: {
        beforeChange: [
          ({ siblingData, value }) => {
            if (siblingData._status === 'published' && !value) {
              return new Date()
            }
            return value
          },
        ],
      },
    },
    {
      type: 'tabs',
      tabs: [
        {
          fields: [hero],
          label: 'Hero',
        },
        {
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              blocks: [
                CallToAction,
                Content,
                MediaBlock,
                Archive,
                Carousel,
                ThreeItemGrid,
                Banner,
                FormBlock,
              ],
              required: true,
            },
          ],
          label: 'Content',
        },
        {
          name: 'meta',
          label: 'SEO',
          fields: [
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({
              hasGenerateFn: true,
            }),
            MetaImageField({
              relationTo: 'media',
            }),

            MetaDescriptionField({}),
            PreviewField({
              // if the `generateUrl` function is configured
              hasGenerateFn: true,

              // field paths to match the target field for data
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
    slugField({
      // Disable the global unique constraint on the slug so that each
      // tenant can have pages with the same slug. The multi‑tenant
      // plugin will enforce uniqueness per tenant via the compound
      // index defined below.
      overrides: (field) => {
        const slugTextField = field.fields[1] as TextField
        slugTextField.unique = false
        return field
      },
    }),
  ],
  // Ensure slug uniqueness per tenant by adding a compound index on slug and tenant.
  indexes: [
    {
      fields: ['slug', 'tenant'],
      unique: true,
    },
  ],
  hooks: {
    afterChange: [revalidatePage],
    afterDelete: [revalidateDelete],
  },
  versions: {
    drafts: {
      autosave: true,
    },
    maxPerDoc: 50,
  },
}
