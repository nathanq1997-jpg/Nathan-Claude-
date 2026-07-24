# Mortgage Overpayment Calculator

A mobile-first calculator that shows UK homeowners how much interest and time
they could save by overpaying their mortgage — monthly, as a one-off lump
sum, or both.

Opens pre-filled with an example £103,500 mortgage at 5.15% over 40 years,
already showing the impact of a £300/month overpayment.

## Features

- Editable mortgage details (balance, rate, term, current payment) with
  sliders and number inputs
- Monthly overpayment slider with quick-select amounts and percentage-based
  entry (% of payment or % of balance/year)
- Optional one-off lump-sum overpayment (now / 6 months / 1 year / custom)
- "Reduce term" vs "reduce payment" overpayment methods
- Headline result cards: interest saved, time saved, mortgage-free date,
  total monthly payment
- Side-by-side comparison table (no overpayments vs. with overpayments)
- Interactive balance chart (Recharts) with a cumulative-interest view and
  a hover tooltip showing both balances and the difference
- Overpayment allowance tracker (20% of balance/year, green/amber/red)
- Scenario comparison cards (£0/£50/£100/£200/£300/£500/custom) — click to
  load into the calculator
- Optional future rate change planning (fixed-rate end date + estimated
  future rate)
- Expandable monthly/yearly amortisation breakdown table
- Reset to defaults, copy scenario summary, copy shareable link (state is
  encoded in the URL), and save a scenario to `localStorage`

## Development

```bash
npm install
npm run dev      # start the dev server on http://localhost:3000
npm run test     # run the mortgage calculation unit tests (vitest)
npm run lint     # eslint
npm run build    # production build
```

## Project structure

- `src/lib/mortgage.ts` — the calculation engine (amortisation, the standard
  repayment formula, comparisons, scenarios, the overpayment allowance, and
  input validation)
- `src/lib/dates.ts` — leap-year-safe date arithmetic
- `src/lib/serialize.ts` / `src/lib/storage.ts` — URL and `localStorage`
  persistence
- `src/hooks/useMortgageInputs.ts` — the calculator's state, wired up to the
  URL and `localStorage`
- `src/components/` — one component per section of the UI (inputs, sliders,
  result cards, chart, allowance warning, scenarios, amortisation table)

This is a disclaimer-only estimate tool and does not constitute financial
advice.
