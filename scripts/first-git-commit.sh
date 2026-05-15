#!/usr/bin/env bash
# Run once in macOS Terminal (Cursor sandbox cannot create .git/hooks).
set -euo pipefail
cd "$(dirname "$0")/.."

ensure_git_repo() {
  if git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
    return 0
  fi
  if [[ -d .git ]]; then
    echo "Removing broken .git folder (init was incomplete)…"
    rm -rf .git
  fi
  echo "Initializing git repository…"
  git init -b main
}

ensure_git_repo

git add -A
echo "--- Staged (first 40 lines) ---"
git status --short | head -40

if git diff --cached --quiet; then
  echo "Nothing to commit."
  exit 0
fi

git commit -m "$(cat <<'EOF'
basic setup is ok

Phone repair booking monorepo: Next.js frontend, Laravel API, Docker Compose,
migrations, booking flow, Color Hunt UI, brand icons, and root npm scripts.
EOF
)"

echo ""
echo "Committed:"
git log -1 --oneline
echo ""
echo "Optional: git remote add origin <url> && git push -u origin main"
