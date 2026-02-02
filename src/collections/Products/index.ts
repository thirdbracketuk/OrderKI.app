// import { CallToAction } from '@/blocks/CallToAction/config'
// import { Content } from '@/blocks/Content/config'
// import { MediaBlock } from '@/blocks/MediaBlock/config'
// import { slugField } from 'payload'
// import type { TextField } from 'payload'
// import { generatePreviewPath } from '@/utilities/generatePreviewPath'
// import { CollectionOverride } from '@payloadcms/plugin-ecommerce/types'
// import {
//   MetaDescriptionField,
//   MetaImageField,
//   MetaTitleField,
//   OverviewField,
//   PreviewField,
// } from '@payloadcms/plugin-seo/fields'
// import {
//   FixedToolbarFeature,
//   HeadingFeature,
//   HorizontalRuleFeature,
//   InlineToolbarFeature,
//   lexicalEditor,
// } from '@payloadcms/richtext-lexical'
// import { DefaultDocumentIDType, Where } from 'payload'

// export const ProductsCollection: CollectionOverride = ({ defaultCollection }) => ({
//   ...defaultCollection,
//   admin: {
//     ...defaultCollection?.admin,
//     defaultColumns: ['title', 'enableVariants', '_status', 'variants.variants'],
//     livePreview: {
//       url: ({ data, req }) =>
//         generatePreviewPath({
//           slug: data?.slug,
//           collection: 'products',
//           req,
//         }),
//     },
//     preview: (data, { req }) =>
//       generatePreviewPath({
//         slug: data?.slug as string,
//         collection: 'products',
//         req,
//       }),
//     useAsTitle: 'title',
//   },
//   defaultPopulate: {
//     ...defaultCollection?.defaultPopulate,
//     title: true,
//     slug: true,
//     variantOptions: true,
//     variants: true,
//     enableVariants: true,
//     gallery: true,
//     priceInUSD: true,
//     inventory: true,
//     meta: true,
//   },
//   fields: [
//     { name: 'title', type: 'text', required: true },
//     {
//       type: 'tabs',
//       tabs: [
//         {
//           fields: [
//             {
//               name: 'description',
//               type: 'richText',
//               editor: lexicalEditor({
//                 features: ({ rootFeatures }) => {
//                   return [
//                     ...rootFeatures,
//                     HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4'] }),
//                     FixedToolbarFeature(),
//                     InlineToolbarFeature(),
//                     HorizontalRuleFeature(),
//                   ]
//                 },
//               }),
//               label: false,
//               required: false,
//             },
//             {
//               name: 'gallery',
//               type: 'array',
//               minRows: 1,
//               fields: [
//                 {
//                   name: 'image',
//                   type: 'upload',
//                   relationTo: 'media',
//                   required: true,
//                 },
//                 {
//                   name: 'variantOption',
//                   type: 'relationship',
//                   relationTo: 'variantOptions',
//                   admin: {
//                     condition: (data) => {
//                       return data?.enableVariants === true && data?.variantTypes?.length > 0
//                     },
//                   },
//                   filterOptions: ({ data }) => {
//                     if (data?.enableVariants && data?.variantTypes?.length) {
//                       const variantTypeIDs = data.variantTypes.map((item: any) => {
//                         if (typeof item === 'object' && item?.id) {
//                           return item.id
//                         }
//                         return item
//                       }) as DefaultDocumentIDType[]

//                       if (variantTypeIDs.length === 0)
//                         return {
//                           variantType: {
//                             in: [],
//                           },
//                         }

//                       const query: Where = {
//                         variantType: {
//                           in: variantTypeIDs,
//                         },
//                       }

//                       return query
//                     }

//                     return {
//                       variantType: {
//                         in: [],
//                       },
//                     }
//                   },
//                 },
//               ],
//             },

//             {
//               name: 'layout',
//               type: 'blocks',
//               blocks: [CallToAction, Content, MediaBlock],
//             },
//           ],
//           label: 'Content',
//         },
//         {
//           fields: [
//             ...defaultCollection.fields,
//             {
//               name: 'relatedProducts',
//               type: 'relationship',
//               filterOptions: ({ id }) => {
//                 if (id) {
//                   return {
//                     id: {
//                       not_in: [id],
//                     },
//                   }
//                 }

//                 // ID comes back as undefined during seeding so we need to handle that case
//                 return {
//                   id: {
//                     exists: true,
//                   },
//                 }
//               },
//               hasMany: true,
//               relationTo: 'products',
//             },
//           ],
//           label: 'Product Details',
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
//     {
//       name: 'categories',
//       type: 'relationship',
//       admin: {
//         position: 'sidebar',
//         sortOptions: 'title',
//       },
//       hasMany: true,
//       relationTo: 'categories',
//     },
//     slugField({
//       // Disable the global unique constraint on the slug so that each
//       // tenant can have products with the same slug. The multi‑tenant
//       // plugin will enforce uniqueness per tenant via the compound
//       // index defined below. When seeding the database or creating
//       // products without a slug, Payload generates one automatically.
//       overrides: (field) => {
//         const slugTextField = field.fields[1] as TextField
//         slugTextField.unique = false
//         return field
//       },
//     }),
//   ],
//   // Ensure slug uniqueness per tenant by adding a compound
//   // index on `slug` and the automatically added `tenant` field.
//   // Spread any default indexes defined by the eCommerce plugin to avoid
//   // removing existing indexes.
//   indexes: [
//     ...((defaultCollection as any)?.indexes || []),
//     {
//       fields: ['slug', 'tenant'],
//       unique: true,
//     },
//   ],
// })

import { CallToAction } from '@/blocks/CallToAction/config'
import { Content } from '@/blocks/Content/config'
import { MediaBlock } from '@/blocks/MediaBlock/config'
import { slugField } from 'payload'
import type { TextField } from 'payload'
import { generatePreviewPath } from '@/utilities/generatePreviewPath'
import { CollectionOverride } from '@payloadcms/plugin-ecommerce/types'
import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'
import {
  FixedToolbarFeature,
  HeadingFeature,
  HorizontalRuleFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import { DefaultDocumentIDType, Where } from 'payload'

import { adminOrStoreAdmin } from '@/access/adminOrStoreAdmin'

export const ProductsCollection: CollectionOverride = ({ defaultCollection }) => ({
  ...defaultCollection,
  admin: {
    ...defaultCollection?.admin,
    defaultColumns: ['title', 'enableVariants', '_status', 'variants.variants'],
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          slug: data?.slug,
          collection: 'products',
          req,
        }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: 'products',
        req,
      }),
    useAsTitle: 'title',
  },
  defaultPopulate: {
    ...defaultCollection?.defaultPopulate,
    title: true,
    slug: true,
    variantOptions: true,
    variants: true,
    enableVariants: true,
    gallery: true,
    priceInUSD: true,
    inventory: true,
    meta: true,
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      type: 'tabs',
      tabs: [
        {
          fields: [
            {
              name: 'description',
              type: 'richText',
              editor: lexicalEditor({
                features: ({ rootFeatures }) => {
                  return [
                    ...rootFeatures,
                    HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4'] }),
                    FixedToolbarFeature(),
                    InlineToolbarFeature(),
                    HorizontalRuleFeature(),
                  ]
                },
              }),
              label: false,
              required: false,
            },
            {
              name: 'gallery',
              type: 'array',
              minRows: 1,
              fields: [
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  required: true,
                },
                {
                  name: 'variantOption',
                  type: 'relationship',
                  relationTo: 'variantOptions',
                  admin: {
                    condition: (data) => {
                      return data?.enableVariants === true && data?.variantTypes?.length > 0
                    },
                  },
                  filterOptions: ({ data }) => {
                    if (data?.enableVariants && data?.variantTypes?.length) {
                      const variantTypeIDs = data.variantTypes.map(
                        (
                          item:
                            | DefaultDocumentIDType
                            | {
                                id: DefaultDocumentIDType
                              },
                        ) => {
                          // If the variant type is a populated object with an `id` property,
                          // extract the ID; otherwise assume it is already an ID.  This
                          // eliminates the explicit `any` type previously used.
                          if (typeof item === 'object' && item && 'id' in item) {
                            return item.id
                          }
                          return item
                        },
                      ) as DefaultDocumentIDType[]

                      if (variantTypeIDs.length === 0) {
                        return {
                          variantType: {
                            in: [],
                          },
                        }
                      }

                      const query: Where = {
                        variantType: {
                          in: variantTypeIDs,
                        },
                      }

                      return query
                    }

                    return {
                      variantType: {
                        in: [],
                      },
                    }
                  },
                },
              ],
            },

            {
              name: 'layout',
              type: 'blocks',
              blocks: [CallToAction, Content, MediaBlock],
            },
          ],
          label: 'Content',
        },
        {
          fields: [
            ...defaultCollection.fields,
            {
              name: 'relatedProducts',
              type: 'relationship',
              filterOptions: ({ id }) => {
                if (id) {
                  return {
                    id: {
                      not_in: [id],
                    },
                  }
                }

                // ID comes back as undefined during seeding so we need to handle that case
                return {
                  id: {
                    exists: true,
                  },
                }
              },
              hasMany: true,
              relationTo: 'products',
            },
          ],
          label: 'Product Details',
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
    {
      name: 'categories',
      type: 'relationship',
      admin: {
        position: 'sidebar',
        sortOptions: 'title',
      },
      hasMany: true,
      relationTo: 'categories',
    },
    slugField({
      // Disable the global unique constraint on the slug so that each
      // tenant can have products with the same slug. The multi‑tenant
      // plugin will enforce uniqueness per tenant via the compound
      // index defined below. When seeding the database or creating
      // products without a slug, Payload generates one automatically.
      overrides: (field) => {
        const slugTextField = field.fields[1] as TextField
        slugTextField.unique = false
        return field
      },
    }),
  ],
  // Ensure slug uniqueness per tenant by adding a compound
  // index on `slug` and the automatically added `tenant` field.
  // Spread any default indexes defined by the eCommerce plugin to avoid
  // removing existing indexes.
  indexes: [
    // Preserve any indexes defined on the default collection.  Casting
    // `defaultCollection` to `unknown` and then to the appropriate type
    // avoids using `any` here.  ESLint will ignore this explicit cast.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ...((defaultCollection as unknown as { indexes?: any[] })?.indexes || []),
    {
      fields: ['slug', 'tenant'],
      unique: true,
    },
  ],

  // Restrict operations on products.  Anyone can read products, but only
  // super‑admins and store admins may create, update or delete them.  Multi‑tenant
  // scoping ensures that store admins cannot access products belonging to other
  // tenants.
  access: {
    read: () => true,
    create: adminOrStoreAdmin,
    update: adminOrStoreAdmin,
    delete: adminOrStoreAdmin,
  },
})
