import { formBuilderPlugin } from '@payloadcms/plugin-form-builder'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { Plugin } from 'payload'
import { GenerateTitle, GenerateURL } from '@payloadcms/plugin-seo/types'
import { FixedToolbarFeature, HeadingFeature, lexicalEditor } from '@payloadcms/richtext-lexical'
import { ecommercePlugin } from '@payloadcms/plugin-ecommerce'

// Bring in the multi‑tenant plugin to add tenant scoping to the ecommerce
// collections.  This plugin will automatically add a `tenant` field to the
// specified collections, provide a tenant selector in the admin UI and
// scope list queries by the currently selected tenant.  See
// https://payloadcms.com/docs/plugins/multi-tenant for full documentation.
import { multiTenantPlugin } from '@payloadcms/plugin-multi-tenant'

// Remove the Stripe adapter and use our custom Cash on Delivery (COD) adapter
// import { stripeAdapter } from '@payloadcms/plugin-ecommerce/payments/stripe'
import { codAdapter } from './codAdapter'

import { Page, Product } from '@/payload-types'
import { getServerSideURL } from '@/utilities/getURL'
import { ProductsCollection } from '@/collections/Products'
import { adminOrPublishedStatus } from '@/access/adminOrPublishedStatus'
import { adminOnlyFieldAccess } from '@/access/adminOnlyFieldAccess'
import { customerOnlyFieldAccess } from '@/access/customerOnlyFieldAccess'
import { isAdmin } from '@/access/isAdmin'
import { isDocumentOwner } from '@/access/isDocumentOwner'

const generateTitle: GenerateTitle<Product | Page> = ({ doc }) => {
  return doc?.title ? `${doc.title} | Payload Ecommerce Template` : 'Payload Ecommerce Template'
}

const generateURL: GenerateURL<Product | Page> = ({ doc }) => {
  const url = getServerSideURL()

  return doc?.slug ? `${url}/${doc.slug}` : url
}

export const plugins: Plugin[] = [
  seoPlugin({
    generateTitle,
    generateURL,
  }),
  formBuilderPlugin({
    fields: {
      payment: false,
    },
    formSubmissionOverrides: {
      admin: {
        group: 'Content',
      },
    },
    formOverrides: {
      admin: {
        group: 'Content',
      },
      fields: ({ defaultFields }) => {
        return defaultFields.map((field) => {
          if ('name' in field && field.name === 'confirmationMessage') {
            return {
              ...field,
              editor: lexicalEditor({
                features: ({ rootFeatures }) => {
                  return [
                    ...rootFeatures,
                    FixedToolbarFeature(),
                    HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4'] }),
                  ]
                },
              }),
            }
          }
          return field
        })
      },
    },
  }),
  ecommercePlugin({
    access: {
      adminOnlyFieldAccess,
      adminOrPublishedStatus,
      customerOnlyFieldAccess,
      isAdmin,
      isDocumentOwner,
    },
    customers: {
      slug: 'users',
    },
    payments: {
      // Use only our COD adapter; no online payment gateway is required
      paymentMethods: [codAdapter({ label: 'Cash on Delivery' })],
    },
    products: {
      productsCollectionOverride: ProductsCollection,
    },
  }),

  // Configure the multi‑tenant plugin.  We specify the `stores` collection
  // as our tenants collection via the `tenantsSlug` option.  All ecommerce
  // collections and supporting collections are listed here so they receive
  // the automatically generated `tenant` field and are scoped by tenant.
  multiTenantPlugin({
    // The slug of the collection that defines tenants.  In this project
    // the Stores collection represents each tenant.
    tenantsSlug: 'stores',
    // Label shown in the tenant selector inside the admin panel.
    tenantSelectorLabel: 'Store',
    // Define which collections should be tenant‑scoped.  For each entry,
    // you can pass an object to customize behaviour (see plugin docs), but
    // leaving the object empty applies defaults.  Collections marked as
    // `isGlobal: true` behave similarly to Globals but create one document
    // per tenant.  Here we include all ecommerce collections and content
    // collections with slugs so each store has its own data.
    collections: {
      pages: {},
      categories: {},
      media: {},
      products: {},
      variantTypes: {},
      variantOptions: {},
      variants: {},
      carts: {},
      orders: {},
      addresses: {},
      transactions: {},
    },
    // Determine which users can access all tenants.  Users with the
    // `admin` role are treated as super‑admins and have access to
    // documents across all stores.  Other users only see documents
    // belonging to their assigned tenants.
    userHasAccessToAllTenants: (user) => {
      return Boolean(user?.roles?.includes('admin'))
    },
  }),
]
