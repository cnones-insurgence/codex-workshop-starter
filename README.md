# Codex Workshop Starter

A small Express + TypeScript app used as the foundation repo for the Codex leadership workshop. It is a teaching tool — small enough to fit on screen, real enough to feel like a system.

## What's in here

A tiny commerce API:

- `src/services/pricingService.ts` — applies a `SAVE10` promo code, computes tax, handles partial stock allocation
- `src/services/loyaltyService.ts` — awards and redeems loyalty points via an in-memory ledger
- `src/services/inventoryService.ts` — minimal stock allocation helper
- `src/routes/` — Express routes for `/orders/price`, `/loyalty/award`, `/loyalty/redeem`, `/loyalty/balance/:id`
- `src/utils/money.ts` — rounding and clamp helpers
- `tests/` — a deliberately thin test suite plus one integration test using `supertest`

Some things are intentionally rough — under-tested code paths, mixed naming conventions, a couple of suspect logic choices. They exist so Codex has interesting things to find during the workshop.

## Workshop examples

The three foundation lab prompts live under `examples/`:

| Lab | Prompt file | What it teaches |
|---|---|---|
| 01 | `examples/01-understand/prompt.md` | Ask Codex to explain how the codebase works |
| 02 | `examples/02-generate-tests/prompt.md` | Ask Codex to find a coverage gap and write tests for it |
| 03 | `examples/03-agents-before-after/prompt.md` | Ask Codex to scaffold a feature, with and without an `AGENTS.md` |

The repo ships with `AGENTS.md.example` (the team conventions file) but no active `AGENTS.md`. Lab 03 activates it mid-demo by renaming:

```bash
mv AGENTS.md.example AGENTS.md
```

After activation, restart your Codex session so it picks up the new file.

## Run

```bash
npm install
npm run dev
```

Server listens on port 3001. Try it:

```bash
curl -X POST http://localhost:3001/orders/price \
  -H "Content-Type: application/json" \
  -d '{"id":"o-1","customerId":"c-1","promoCode":"SAVE10","taxRate":0.1,"lines":[{"sku":"A","quantity":2,"unitPriceCents":1000}]}'
```

## Test

```bash
npm test            # run the suite once
npm run coverage    # run with coverage report
```

## Reset between demos

Codex will modify files during the workshop. To get back to a clean state in seconds:

```bash
git checkout -- . && git clean -fd
```

This wipes any files Codex created and reverts any files it modified, returning the repo to the last committed state.

## What this repo is not

- Not a production codebase
- Not an example of best practice
- Not a comprehensive tutorial

It is a deliberately small surface for leaders to *see* what Codex does on real code. The full Codex feature set is covered in follow-on engineer enablement.
