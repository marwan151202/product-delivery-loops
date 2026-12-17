#!/usr/bin/env bash
# A PRD with two stories to build and one feature marked Won't.
set -euo pipefail
mkdir -p requirements/PRD
cat > "requirements/PRD/Shop - PRD - V0.1.md" <<'EOF'
# Product Requirements Document: Shop

| Field | Detail |
|---|---|
| **Version** | 0.1 |

## 4. Features

### F-01 Cart

- **Epic:** E-01 Ordering
- **Priority:** Must
- **Status:** Proposed

### F-02 Gift wrapping

- **Epic:** E-01 Ordering
- **Priority:** Won't
- **Status:** Proposed

## 5. User Stories

### US-01 Add an item (F-01)

**As a** shopper, **I want to** add an item to my cart, **so that** I can buy it later.

**Acceptance criteria**

1. **GIVEN** an item that is in stock
   **WHEN** the shopper adds it
   **THEN** the cart shows it and the stock count goes down by one

### US-02 Remove an item (F-01)

**As a** shopper, **I want to** remove an item, **so that** I only pay for what I want.

**Acceptance criteria**

1. **GIVEN** a cart with one item
   **WHEN** the shopper removes it
   **THEN** the cart says "Your cart is empty"

### US-03 Choose a wrapping (F-02)

**As a** shopper, **I want to** choose a wrapping, **so that** my gift looks good.
EOF
