#!/usr/bin/env bash
# A product folder with its documents but no docs/agents/deliver-requirements.md.
set -euo pipefail

mkdir -p requirements
printf '# BRD: Shop\n\n| **Version** | 1.0 |\n\n## 7. Business Requirements\n\n| ID | Requirement | Priority |\n|---|---|---|\n| BR-CART-01 | Shoppers can add an item to a cart. | Must |\n' > "requirements/Shop - BRD - V1.0.md"
printf '# PRD: Shop\n\n| **Version** | 1.0 |\n\n## F-CART-01 Cart\n\nTraces to BR-CART-01.\n' > "requirements/Shop - PRD - V1.0.md"
printf '# Backlog: Shop\n\nVersion v1.0\n\n## Epic: Cart\n\n### US-1.1 Add to cart\nAs a shopper I want to add an item to my cart so that I can buy it later. (F-CART-01)\n' > requirements/backlog.md
