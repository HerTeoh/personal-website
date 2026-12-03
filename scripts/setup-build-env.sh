#!/usr/bin/env bash
# Setup script for the BUILD cloud environment only (website code work).
# Paste into: cloud environment menu -> Edit -> Setup script.
# Do NOT use in the CONTENT environment; that one should run without Ponytail.
#
# Installs the Ponytail plugin at user scope, so it never lands in the repo's
# .claude/settings.json and the content environment stays clean.
# Pinned to v5.3.3 (commit 7801d06), the version reviewed on 2026-11-04.
set -euo pipefail

PONYTAIL_REF="v5.3.3"

# ledger=false: the task board CSV is useless in an ephemeral container.
# sendNames=false: belt and braces; webhookUrl stays empty, so nothing leaves the container.
claude plugin install ponytail \
  --marketplace "DietrichGebert/ponytail#${PONYTAIL_REF}" \
  --config ledger=false \
  --config sendNames=false \
  -y
