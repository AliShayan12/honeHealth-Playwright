# Hone Health — Playwright QA Suite

A small, self-directed Playwright test suite built against the public intake flow at
[start.honehealth.com](https://start.honehealth.com/hermes/landing), created as a hands-on exploration
of Hone Health's product ahead of applying for the Quality Engineer II role.

## What this covers

- **Manual exploratory testing** of the public intake → flow (gender selection, state-based
  service availability, contact info step).
- **One automated E2E test**, built using the Page Object Model, verifying that users in a state where
  Hone does not currently operate see a clear "not available in your area" message rather than being
  allowed to proceed to checkout.

This intentionally covers a single, verified flow rather than claiming broad coverage — it's scoped to
what was actually tested manually first, then automated.

## Structure

- `tests/pages/landingPage.js` — Page Object for the intake landing flow
- `tests/utils/commonStrings.js` — test data and expected copy (all synthetic — no real personal data)
- `specs/honehealth-unavailable-flow.spec.js` — the test itself

## Running it

\`\`\`bash
npm install
npx playwright test
\`\`\`

## Notes

- All test data (name, email) is fictional/synthetic by design, in line with treating any healthcare
  product's data with the same care as real patient data would require — even on a public, pre-login
  flow.
- This only covers the public, unauthenticated portion of the funnel — nothing behind login was tested.
