import type { PaymentAdapterClient, PaymentAdapterClientArgs } from '@payloadcms/plugin-ecommerce/types'

/*
 * Client‑side Cash on Delivery payment adapter.
 *
 * This adapter tells the EcommerceProvider that the `cod` payment method
 * supports confirming orders. We mark `initiatePayment` as `false` to
 * indicate that it is optional for COD; the checkout page can call
 * confirmOrder directly when the order is ready to be placed.
 */

export type CODAdapterClientArgs = PaymentAdapterClientArgs

export const codAdapterClient: (args?: CODAdapterClientArgs) => PaymentAdapterClient = () => {
  return {
    name: 'cod',
    label: 'Cash on Delivery',
    // We don’t need to initiate a payment for COD, so this can be set to false
    initiatePayment: false,
    // COD orders must be confirmed, so set confirmOrder to true to expose
    // the confirmOrder API via usePayments
    confirmOrder: true,
  }
}