// import type { CollectionConfig } from 'payload'

// import {
//   FixedToolbarFeature,
//   InlineToolbarFeature,
//   lexicalEditor,
// } from '@payloadcms/richtext-lexical'
// import path from 'path'
// import { fileURLToPath } from 'url'

// const filename = fileURLToPath(import.meta.url)
// const dirname = path.dirname(filename)

// export const Media: CollectionConfig = {
//   admin: {
//     group: 'Content',
//   },
//   slug: 'media',
//   access: {
//     read: () => true,
//   },
//   fields: [
//     {
//       name: 'alt',
//       type: 'text',
//       required: true,
//     },
//     {
//       name: 'caption',
//       type: 'richText',
//       editor: lexicalEditor({
//         features: ({ rootFeatures }) => {
//           return [...rootFeatures, FixedToolbarFeature(), InlineToolbarFeature()]
//         },
//       }),
//     },
//   ],
//   upload: {
//     staticDir: path.resolve(dirname, '../../public/media'),
//   },
// }

import type { CollectionConfig } from 'payload'

import {
  FixedToolbarFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import path from 'path'
import { fileURLToPath } from 'url'

import { adminOrStoreAdmin } from '@/access/adminOrStoreAdmin'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export const Media: CollectionConfig = {
  admin: {
    group: 'Content',
  },
  slug: 'media',
  access: {
    // Anyone can read media, but only super admins or store admins can upload or modify files.
    read: () => true,
    create: adminOrStoreAdmin,
    update: adminOrStoreAdmin,
    delete: adminOrStoreAdmin,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
    {
      name: 'caption',
      type: 'richText',
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [...rootFeatures, FixedToolbarFeature(), InlineToolbarFeature()]
        },
      }),
    },
  ],
  upload: {
    staticDir: path.resolve(dirname, '../../public/media'),
  },
}
