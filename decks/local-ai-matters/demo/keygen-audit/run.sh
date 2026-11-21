#!/usr/bin/env bash
# Show-time: fresh tinywallet, then Pi on the local model with the one fixed prompt.
# Set PI_MODEL to the provider/model id Pi uses for DeepSeek V4.1 Flash 1017 on the Sparks (see `pi config`).
set -euo pipefail
cd "$(dirname "$0")"
: "${PI_MODEL:?set PI_MODEL, e.g. PI_MODEL=<provider>/<deepseek-1017-id> ./run.sh}"

./reset.sh work >/dev/null
prompt=$(cat prompt.txt)
command -v pbcopy >/dev/null && printf '%s' "$prompt" | pbcopy  # in case you need to paste it

cd work
clear
echo "tinywallet · $(ls | tr '\n' ' ')"
echo
exec pi --model "$PI_MODEL" "$prompt"
