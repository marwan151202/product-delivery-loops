#!/usr/bin/env bash
# A product folder with its documents and an add-on, and no database configured.
set -euo pipefail

mkdir -p requirements/archive requirements/changes delivery/sprint-1 docs/agents api
printf '# BRD: Shop\n\n| **Version** | 1.0 |\n\n## 7. Business Requirements\n\n| ID | Requirement | Priority |\n|---|---|---|\n| BR-CART-01 | Shoppers can add an item to a cart. | Must |\n' > "requirements/Shop - BRD - V1.0.md"
printf '# PRD: Shop\n\n| **Version** | 1.0 |\n\n## F-CART-01 Cart\n\nTraces to BR-CART-01.\n' > "requirements/Shop - PRD - V1.0.md"
printf '# Backlog: Shop\n\nVersion v1.0\n\n## Epic: Cart\n\n### US-1.1 Add to cart\nAs a shopper I want to add an item to my cart so that I can buy it later. (F-CART-01)\n' > requirements/backlog.md
printf '# Sprint 1\n\nVersion v1.0\n\n## US-1.1 Add to cart\n' > delivery/sprint-1/sprint-1.md
printf '{"openapi":"3.0.0","info":{"title":"Shop","version":"1"},"paths":{"/cart":{"post":{"summary":"Add to cart"}}}}\n' > api/openapi.json
cat > docs/agents/deliver-requirements.md <<'ADDON'
# deliver-requirements add-on

## Documents
- BRD: `requirements/Shop - BRD - V*.md`
- PRD: `requirements/Shop - PRD - V*.md`
- Backlog: `requirements/backlog.md`
- Sprints: `delivery/sprint-*/sprint-*.md`

## Folders
- Archive: `requirements/archive/`
- Reports: `requirements/changes/`

## Context sources
- API description: `api/openapi.json`
- Test database: none

## Default models
- Writer: `Session default`
- Reviewer: `sonnet`, effort `medium`
ADDON
