# DevBrief: Stripe integration and reporting boundaries

**Public architecture whitepaper · December 2026 · proposal, not a deployment report**

DevBrief translates software changes into updates that clients and developers can understand. The billing design should preserve that simplicity: the buyer chooses a plan, Stripe handles subscription billing, and DevBrief shows what the workspace can use and why. This document describes a reference design. It contains no private account configuration, identities, production receipts, or launch commitments.

## 1. Isolate billing at the account boundary

A **DV Labs-owned Stripe account dedicated to DevBrief** and an isolated DevBrief sandbox are in place, separate from the existing DV Labs Stripe account. The project owner reports that View Only access to the dedicated account was accepted. This is an access milestone, not evidence that the app can take payments or that production checkout has passed testing. A product is a catalog object, not a security boundary. Standard Stripe account roles apply to the account; for example, View Only may view and export customer, payment, and reporting data for the account to which it is assigned. Treat the merchant’s account as an operational system, not a place to distribute partner-facing analytics.

Before production, establish which legal entity sells the service, appears on receipts, receives funds, and handles taxes, refunds, disputes, and support. Keep those decisions separate from technical implementation. Do not store account credentials in this registry.

References: [Stripe, multiple separate accounts](https://docs.stripe.com/get-started/account/multiple-accounts) · [Stripe, team roles](https://docs.stripe.com/get-started/account/teams/roles) · [Stripe, sandboxes](https://docs.stripe.com/sandboxes)

## 2. Define three plans before defining prices

| Illustrative plan | Use case | Billing behavior |
| --- | --- | --- |
| **Free** | Evaluate the product with a capped brief allowance | DevBrief grants the allowance locally; no subscription or card required by this design. |
| **Solo** | An independent developer producing client-ready summaries | One workspace seat with included usage and reusable reporting formats. |
| **Studio** | A team managing updates across client projects | Shared workspace, multiple seats, team templates, and usage visibility. |

For the first release, prefer fixed monthly prices and disclosed usage limits over automated overage charges. Price points, quotas, seat counts, and trial policies are product decisions, not approved terms. Keep template-based explanations and model-assisted fallback costs measurable before offering unlimited or annual plans.

## 3. Wire the site buttons without granting dashboard access

See the [DevBrief Stripe site handoff](DevBrief-Stripe-Site-Handoff.md) for the implementation checklist. Free starts within DevBrief. A payment button can point to a Stripe-hosted link for an approved standalone service. When paid checkout unlocks a specific DevBrief workspace, use authenticated Checkout Sessions and verify billing server-side. The web developer does not need Dashboard access or a secret key to place a hosted link.

### Map settled billing evidence to workspace access

1. **Authorize checkout.** An authenticated billing admin selects a plan. A server-side allowlist maps the plan and deployment environment to a Stripe Price ID. Never accept a caller-supplied customer, workspace, or price identifier as authorization.
2. **Bind ownership.** Maintain a durable mapping from the workspace to the Stripe customer and subscription in the correct Stripe account and mode. An email match alone is not an ownership check.
3. **Verify events.** Use signed webhook delivery with the raw request body. Validate environment, mapped customer and subscription, expected price, and current subscription state. Deduplicate events and fetch current state when necessary because callbacks can arrive more than once or out of order. Keep reconciliation separate from checkout redirects.
4. **Apply policy.** A browser redirect is not proof of payment. For paid plans, apply the written entitlement rules only from verified billing evidence. Handle trials, cancellation, retries, and grace periods explicitly rather than treating every subscription state as paid.
5. **Limit subscription management.** Create a customer portal session server-side for the authorized billing admin of the matched workspace. Configure only the allowed actions. Treat Stripe API keys and webhook secrets as server-only and keep test and live values separate.

References: [Stripe, subscription lifecycle events](https://docs.stripe.com/billing/subscriptions/webhooks) · [Stripe, webhooks](https://docs.stripe.com/webhooks) · [Stripe, customer portal](https://docs.stripe.com/customer-management) · [Stripe, API keys](https://docs.stripe.com/keys)

## 4. Report outcomes without exposing billing records

Give collaborators an app-level, role-gated view of aggregate plan counts, paid conversions, recurring revenue, failed renewals, refunds, and churn. Show the time window, currency, whether data is test or live, and when the report last reconciled. Do not expose contact information, invoices, payment credentials, unrelated workspaces, or account-wide exports through this view. Use appropriate safeguards for very small cohorts.

Keep active subscribers, recurring revenue, collected cash, tax, and refunds separate. Count a workspace once in subscription metrics. Separate one-off fees, test payments, and reversals. If a business needs Stripe-native access, separately verify the exact role and account scope; in-app reporting is the default for partners who only need insights.

## 5. Test matrix and release evidence

| Synthetic check | Pass condition |
| --- | --- |
| Checkout success URL opened before verified payment | UI shows that payment is being confirmed; no paid entitlement is granted. |
| Same event redelivered; events received out of order | Entitlement and reporting reflect current verified state once. |
| Invalid signature, unknown price, or wrong environment | No billing or entitlement change. |
| Client attempts to change plan for another workspace | Request is rejected before checkout or portal session creation. |
| Partner opens an aggregate report | Only permitted workspace aggregates are returned, including through exports. |
| Failed renewal or cancellation | The pre-agreed grace and downgrade policy applies once. |
| Checkout switched off for rollback | New starts stop; existing subscribers’ access and event reconciliation continue. |

A running checkout page, a merged PR, and a sandbox invoice prove different things. Record the environment and evidence for each release claim. Require a completed sandbox flow, an authorization test, and an owner review of the seller identity, policies, prices, and access before activating production billing.

## Evidence-aware explanation example

- **Input:** A fictional PR adds plan IDs and a Checkout button with passing local checks. No sandbox invoice exists.
- **Supported:** “The checkout entry point is in code. A test subscription has not been verified.”
- **Not supported:** “Customers can now subscribe,” “the payment cleared,” or “the partner can see reports.”
- **Upgrade the claim only with:** exact deployed revision, correct account and mode, a verified subscription or payment record, and a separate permissions check for the audience.

This paper is an implementation reference. It does not grant access, bind a particular Stripe account, or establish that any live service is billing customers.
