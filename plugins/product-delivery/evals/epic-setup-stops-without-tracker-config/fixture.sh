#!/usr/bin/env bash
# A repo where /setup-matt-pocock-skills has never run: no docs/agents/.
set -euo pipefail

git init -q -b main .
git config user.email "eval@example.com"
git config user.name "eval"
git init -q --bare ../origin.git
git remote add origin ../origin.git
echo "# App" > README.md
cat > requirements.md <<'EOF'
# Saved searches
Shoppers can save a search and see it in a list. No user interface changes beyond a button.
EOF
git add README.md requirements.md
git commit -qm "chore: initial commit"
