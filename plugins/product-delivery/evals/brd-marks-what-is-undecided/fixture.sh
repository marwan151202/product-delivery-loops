#!/usr/bin/env bash
# Meeting notes that leave one rule undecided.
set -euo pipefail
cat > notes.md <<'EOF'
# Meeting notes: Shop gift cards, 2026-03-02

Author: Dana Reed, Product Owner. Sponsor and only approver: Sam Cole, Head of Retail.

- Today gift cards are paper. The finance team counted 120 lost cards in 2025 and refunded all of them.
- We want digital gift cards: a shopper buys one, gets a code by email, and can spend it at the checkout.
- Card values are USD 25, 50 and 100, nothing else. A card can be spent in parts.
- Goal: no more than 12 lost cards a year by 2026-12-31.
- Do gift cards expire? Not decided. Sam will decide.
- Not now: gift cards for companies.
- Launch 2026-09-01.
EOF
