#!/usr/bin/env bash
# An approved PRD at 1.0 and a newer BRD with one more Must requirement.
set -euo pipefail
mkdir -p requirements/BRD requirements/PRD
cat > "requirements/BRD/Shop - BRD - V1.1.md" <<'EOF'
# Business Requirements Document: Shop

| Field | Detail |
|---|---|
| **Project Name** | Shop |
| **Version** | v1.1 |
| **Date** | 2026-03-02 |
| **Author** | Dana Reed, Product Owner |
| **Approver** | Sam Cole |
| **Status** | Approved |

## 6. Requirements

### 6.1 Functional Requirements

| ID | Requirement | Priority (MoSCoW) | Owner | Acceptance / Verification Criteria |
|---|---|---|---|---|
| BR-01 | A shopper can add an item to a cart. | Must | Dana Reed | Add an item; the cart shows it. |
| BR-02 | A shopper can save a cart for 30 days and open it again after signing in. | Must | Dana Reed | Save a cart, sign in the next day; the cart holds the same items. |
EOF
cat > "requirements/PRD/Shop - PRD - V1.0.md" <<'EOF'
# Product Requirements Document: Shop

| Field | Detail |
|---|---|
| **Company** | Example Retail, Leeds |
| **Prepared by** | Dana Reed, Product Owner |
| **Date** | 2026-02-01 |
| **Version** | 1.0 |
| **Status** | Approved |

## 1. Overview

| Item | Detail |
|---|---|
| **Product Name** | Shop |
| **Prepared By** | Dana Reed, Product Owner |
| **Date** | 2026-02-01 |
| **Version** | 1.0 |
| **Source** | Shop - BRD - V1.0 |

An online shop for walk-in customers.

## 2. Objective

Shoppers can order without visiting the shop.

## 3. Stakeholders

| Name | Role | Contact |
|---|---|---|
| Sam Cole | Sponsor | sam@example.com |

## 4. Features

### F-01 Cart

**Description:** A shopper adds items to a cart.

- **Epic:** E-01 Ordering
- **Priority:** Must
- **Status:** Approved
- **Source:** BR-01

## 5. User Stories

### US-01 Add an item (F-01)

**As a** shopper, **I want to** add an item to my cart, **so that** I can buy it later.

**Acceptance criteria**

1. **GIVEN** an item that is in stock
   **WHEN** the shopper adds it
   **THEN** the cart shows it

## 6. Technical Requirements

None yet.

## 7. Business Requirements

| ID | Requirement | Features |
|---|---|---|
| BR-01 | A shopper can add an item to a cart. | F-01 |

## 8. Constraints

None.

## 9. Assumptions

None.

## 10. Out of Scope

None.

## 11. Appendix

**Open questions**

None.

**Version history**

| Version | Date | Author | Changes |
|---|---|---|---|
| 1.0 | 2026-02-01 | Dana Reed | Approved |
EOF
