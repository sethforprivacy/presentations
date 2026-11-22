#!/usr/bin/env bash
# Rebuild a clean copy of tinywallet in ./work (or $1) for the agent to audit.
set -euo pipefail
cd "$(dirname "$0")"
work="${1:-work}"

rm -rf "$work"
cp -R seed "$work"
cd "$work"
git init -q
# The seed repo is throwaway and the machine may have commit.gpgsign=true globally (this MBP does),
# which fails on the fake tinywallet identity. Disable signing for this repo only, and set the identity
# here rather than per-command so commits the agent makes during the demo work too.
git config commit.gpgsign false
git config tag.gpgsign false
git config user.name tinywallet
git config user.email dev@tinywallet.invalid
git add -A
git commit -q -m "tinywallet: initial commit"
echo "Fresh tinywallet in $(pwd)"
