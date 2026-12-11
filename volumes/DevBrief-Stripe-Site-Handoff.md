# DevBrief Stripe site handoff

**Implementation brief · Account access in place; checkout not launched**

DV Labs owns a separate Stripe account dedicated to DevBrief. The invited collaborator accepted View Only access to the dedicated account, as reported by the project owner. This is account-wide read access, not access limited to one product, and it does not extend to the main DV Labs Stripe account. The handoff does not include live prices, checkout links, or app billing. Use the DevBrief sandbox before enabling production checkout. Final prices, cadence, taxes, refund policies, and the legal seller name displayed to buyers still require owner review.

## Which button goes where?

| Button | Website destination | When to use it |
| --- | --- | --- |
| **Start Free** | DevBrief sign-up or onboarding | The app grants free access. No Stripe object or card is required. |
| **Choose Solo** / **Choose Studio** | Authenticated DevBrief upgrade action that creates a Stripe Checkout Session server-side | Billing changes access or limits for a particular workspace. Do not launch these routes until the workspace and billing checks below pass. |
| **Pay for a standalone service** | An approved Stripe-hosted Payment Link from the dedicated account | Use for a separately scoped service that does not automatically unlock app access. Use a distinct link per approved service or price. |
| **Manage billing** | DevBrief server action that creates a Stripe customer-portal session | Only an authorized billing admin can manage their own workspace’s verified Stripe customer. |

For a standalone service, start with a normal site-styled link to the approved hosted checkout. If a native embed is wanted, Stripe can generate [Buy button code](https://docs.stripe.com/payment-links/buy-button). Do not publish a placeholder link. In the handoff manifest, record each button label, approved price/currency/cadence, sandbox or live mode, destination, confirmation behavior, and verifier. Keep actual billing settings and the manifest for unpublished links in the private project.

## Backend checklist

1. Authenticate the user and verify they can manage billing on the requested workspace. From that workspace and the selected tier, resolve the allowed Stripe Price server-side; never trust a Price ID supplied by the browser.
2. Persist the workspace-to-customer and subscription mapping. Create Checkout in the correct account and environment. Keep payment credentials and webhook secrets server-side, separate for sandbox and live.
3. Verify webhook signatures on the raw request body. Check the expected account context and mode, customer, subscription, and price. Handle retries and out-of-order delivery. Process each event once, and reconcile against current Stripe state.
4. Show a pending state after Checkout redirect. Upgrade the workspace only when verified billing satisfies the plan policy; handle failed renewals, cancellation, and refunds separately. Email address and return URL are not proof of workspace ownership or payment.
5. Give the implementation partner DevBrief-only aggregate reporting by default. A Stripe View Only role is scoped to an account, not to a product, and can expose customer and payment records in that account. No Stripe team role is required to add hosted payment links or render aggregate reports.

## Before publishing

- Confirm merchant identity and receipt/statement descriptor with the account owner; verify approved pricing, tax treatment, refund and support contacts.
- Test successful checkout and renewal, failure/cancellation, duplicate or invalid webhooks, cross-workspace access, and a checkout return before payment confirmation. Keep production buttons disabled until those checks pass.
- Verify that the partner report returns only permitted DevBrief aggregates. Keep customer rows, unrelated products, Stripe user identities, account IDs, API credentials, and invitation links out of this public repository.

References: [Architecture and test matrix](DevBrief-Stripe-Integration-Whitepaper.md) · [Stripe team roles](https://docs.stripe.com/get-started/account/teams/roles) · [Stripe Checkout fulfillment](https://docs.stripe.com/checkout/fulfillment) · [Subscription webhooks](https://docs.stripe.com/billing/subscriptions/webhooks).
