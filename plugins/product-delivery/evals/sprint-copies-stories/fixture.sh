#!/usr/bin/env bash
# A PRD with a story whose wording is odd on purpose: the sprint must copy it, not fix it.
set -euo pipefail
mkdir -p requirements/PRD
cat > "requirements/PRD/Shop - PRD - V1.0.md" <<'EOF'
# Product Requirements Document: Shop

| Field | Detail |
|---|---|
| **Company** | Example Retail, Leeds |
| **Prepared by** | Dana Reed, Product Owner |
| **Version** | 1.0 |

## 4. Features

### F-01 Cart

- **Epic:** E-01 Ordering
- **Priority:** Must

## 5. User Stories

### US-01 Add an item (F-01)

**As a** shopper, **I want to** add an item to my cart, **so that** I can buy it later.

**Acceptance criteria**

1. **GIVEN** an item that is in stock
   **WHEN** the shopper adds it
   **THEN** the cart, it shows the item within 2 seconds

### US-02 Remove an item (F-01)

**As a** shopper, **I want to** remove an item, **so that** I only pay for what I want.

**Acceptance criteria**

1. **GIVEN** a cart with one item
   **WHEN** the shopper removes it
   **THEN** the cart says "Your cart is empty"
EOF
