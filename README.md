# Payooo — MFS Demo App

Payooo is a responsive mobile financial services (MFS) frontend built with Next.js. It presents common wallet tasks in a phone-shaped interface and includes a local mock service so the flows can be tried without a remote API.

> **Demo only:** balances and transactions are stored in the browser. This app does not connect to banks, mobile money providers, or billers, and must not be used to move real money or enter real account details.

## Features

- Responsive phone shell with independent scrolling for long screens
- Demo sign-in with persisted session
- Add Money, Cash Out, Transfer, Pay Bill, and Bonus flows
- Cash Out fee preview and 1.5% fee deduction
- Input validation, PIN verification, loading states, and inline feedback
- Balance visibility toggle
- Transaction history with search, direction filters, and transaction details
- One-time demo coupon redemption
- Resettable demo data and seed transactions

## Run locally

### Requirements

- Node.js 20.9 or later
- npm

### Setup

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Demo access

| Field | Value |
| --- | --- |
| Mobile number | `1234` |
| PIN | `1234` |

The login screen also has a demo autofill hint. These credentials are only for the local mock experience.

## Demo services

The mock service lives in `src/lib/mfsService.js`. Its async operations read and write browser `localStorage`:

- Session: `payooo:session`
- Account state: `payooo:state` (balance, transaction history, and used coupons)

Use **Reset Demo Data** from Transaction History to restore the starting balance and seed transactions. Signing out clears the saved session but keeps the account state.

## Project structure

```text
src/
  app/                  Next.js app entry, metadata, and global styles
  components/
    mfs/                 Phone shell, dashboard, and MFS screens
    ui/                  Shared fields, buttons, and toast feedback
  constants/mfs.js       Demo credentials, seed data, banks, billers, coupons
  lib/mfsService.js      Async localStorage mock service
  lib/utils.js           Shared class and formatting helpers
public/images/           App logo and interface icons
```

## Main technologies

- Next.js App Router
- React
- Tailwind CSS
- `clsx` and `tailwind-merge` for class composition

## Replacing the mock service

`src/lib/mfsService.js` is the boundary between the UI and demo data. To connect a backend, replace its localStorage implementations with API calls while keeping the async operation interface and returned account/transaction shapes consistent. Add server-side authentication, authorization, validation, and persistence before using real financial data.
