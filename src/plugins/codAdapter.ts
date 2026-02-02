import type { PaymentAdapter } from '@payloadcms/plugin-ecommerce/types'
import type { Field, GroupField, PayloadRequest } from 'payload'

/*
 * Cash on Delivery payment adapter
 *
 * This adapter allows orders to be placed without processing an online payment.
 * When a checkout is completed using cash on delivery (COD), a transaction is
 * recorded with status `pending` and an order is created immediately. No
 * external services are called and no secret keys are required. Admins can
 * review COD transactions and update their status manually when payment is
 * received.
 */

export type CODAdapterArgs = {
  /**
   * Optional label to display in the admin panel or in the frontend. Defaults
   * to `Cash on Delivery`.
   */
  label?: string
}

export const codAdapter = (args: CODAdapterArgs = {}): PaymentAdapter => {
  const label = args.label ?? 'Cash on Delivery'

  /*
   * Initiate a cash on delivery transaction. This method creates a transaction
   * record in the `transactions` collection but does not collect payment. The
   * transaction is marked as `pending` until the order is confirmed. It
   * returns a simple message to the client; no further data is required.
   */
  const initiatePayment: PaymentAdapter['initiatePayment'] = async ({
    data,
    req,
    transactionsSlug = 'transactions',
  }) => {
    const payload = req.payload
    const { cart, billingAddress, shippingAddress, customerEmail, currency } = data

    if (!cart || !cart.items || cart.items.length === 0) {
      throw new Error('Cart is empty or not provided.')
    }

    // Flatten the cart items into a minimal representation containing only
    // product IDs, variant IDs, quantity, and any custom properties. This
    // mirrors the shape used by the built‑in Stripe adapter.
    const flattenedCart = cart.items.map((item) => {
      const productID = typeof item.product === 'object' ? item.product.id : item.product
      const variantID = item.variant
        ? typeof item.variant === 'object'
          ? item.variant.id
          : item.variant
        : undefined
      // Preserve any additional custom properties on the cart item (e.g., options)
      const { product: _product, variant: _variant, ...customProps } = item as any
      return {
        ...customProps,
        product: productID,
        quantity: item.quantity,
        ...(variantID ? { variant: variantID } : {}),
      }
    })

    const amount = cart.subtotal ?? 0
    const currencyCode = (currency || cart.currency || 'usd').toUpperCase()

    // Create a transaction with status `pending`. When the order is confirmed,
    // this transaction will be linked to the order and its status can be
    // updated to `succeeded` by an admin if desired.
    const transaction = await payload.create({
      collection: transactionsSlug,
      data: {
        ...(req.user ? { customer: req.user.id } : { customerEmail }),
        amount,
        billingAddress,
        cart: cart.id,
        currency: currencyCode,
        items: flattenedCart,
        paymentMethod: 'cod',
        status: 'pending',
        cod: {},
      },
    })

    return {
      message: 'Cash on delivery initiated successfully.',
      transactionID: transaction.id,
    }
  }

  /*
   * Confirm a cash on delivery order. This method creates an order record,
   * links it with the transaction (if provided), and marks the cart as
   * purchased. If a transaction does not yet exist (i.e. initiatePayment
   * was skipped), it will create one on the fly and immediately mark it as
   * `succeeded`.
   */
  const confirmOrder: PaymentAdapter['confirmOrder'] = async ({
    data,
    cartsSlug = 'carts',
    ordersSlug = 'orders',
    req,
    transactionsSlug = 'transactions',
  }) => {
    const payload = req.payload

    // Destructure data passed from the client. The client may send the
    // transactionID and cartID. Both are optional: if transactionID exists
    // we fetch the transaction; if not, we will create one from the cart.
    const {
      transactionID,
      cartID,
      customerEmail,
      billingAddress: billingAddressOverride,
      shippingAddress: shippingAddressOverride,
    } = data as any

    let transaction: any = null
    let cart: any = null

    // Fetch existing transaction if provided
    if (transactionID) {
      transaction = await payload.findByID({
        collection: transactionsSlug,
        id: transactionID,
      })
    }

    // Resolve the cart ID either from args or from the transaction
    const resolvedCartID = cartID || transaction?.cart
    if (!resolvedCartID) {
      throw new Error('Cart ID is required to confirm an order.')
    }

    // Retrieve the cart to confirm it contains items
    cart = await payload.findByID({ collection: cartsSlug, id: resolvedCartID })
    if (!cart || !cart.items || cart.items.length === 0) {
      throw new Error('Cart is empty.')
    }

    // Flatten cart items into the snapshot used by the order
    const flattenedCart = cart.items.map((item: any) => {
      const productID = typeof item.product === 'object' ? item.product.id : item.product
      const variantID = item.variant
        ? typeof item.variant === 'object'
          ? item.variant.id
          : item.variant
        : undefined
      const { product: _product, variant: _variant, ...customProps } = item as any
      return {
        ...customProps,
        product: productID,
        quantity: item.quantity,
        ...(variantID ? { variant: variantID } : {}),
      }
    })

    const amount = cart.subtotal ?? 0
    const currencyCode = (cart.currency || 'usd').toUpperCase()

    // Use the provided addresses or fall back to the transaction/billingAddress
    const orderBillingAddress = billingAddressOverride || transaction?.billingAddress
    const orderShippingAddress = shippingAddressOverride || transaction?.billingAddress

    // Create the order in the orders collection. COD orders are marked as
    // `processing` by default to indicate they are awaiting payment. Admins can
    // update the status later (e.g. to `completed` once payment is received).
    const order = await payload.create({
      collection: ordersSlug,
      data: {
        amount,
        currency: currencyCode,
        ...(req.user ? { customer: req.user.id } : { customerEmail }),
        items: flattenedCart,
        billingAddress: orderBillingAddress,
        shippingAddress: orderShippingAddress,
        status: 'processing',
        ...(transaction ? { transactions: [transaction.id] } : {}),
      },
    })

    // Mark the cart as purchased to prevent further modifications
    const timestamp = new Date().toISOString()
    await payload.update({
      id: resolvedCartID,
      collection: cartsSlug,
      data: {
        purchasedAt: timestamp,
      },
    })

    // If there was an existing transaction, link it to the order and set
    // status to `succeeded`. Otherwise create a new transaction and link it.
    if (transaction) {
      await payload.update({
        id: transaction.id,
        collection: transactionsSlug,
        data: {
          order: order.id,
          status: 'succeeded',
        },
      })
    } else {
      // Create a new transaction for COD and immediately mark it as succeeded
      const newTransaction = await payload.create({
        collection: transactionsSlug,
        data: {
          ...(req.user ? { customer: req.user.id } : { customerEmail }),
          amount,
          billingAddress: orderBillingAddress,
          cart: cart.id,
          currency: currencyCode,
          items: flattenedCart,
          paymentMethod: 'cod',
          status: 'succeeded',
          order: order.id,
          cod: {},
        },
      })
      transaction = newTransaction
    }

    return {
      message: 'Order placed successfully.',
      orderID: order.id,
      transactionID: transaction.id,
    }
  }

  // Define a group field for COD so that the admin interface can display
  // payment‑method specific fields. In this simple example we just include a
  // free‑form notes field.
  const groupField: GroupField = {
    name: 'cod',
    type: 'group',
    admin: {
      condition: (data: any) => {
        const path = 'paymentMethod'
        return data?.[path] === 'cod'
      },
    },
    fields: [
      {
        name: 'notes',
        type: 'textarea',
        label: 'Notes',
      },
    ],
  }

  return {
    name: 'cod',
    label,
    group: groupField,
    initiatePayment,
    confirmOrder,
  }
}