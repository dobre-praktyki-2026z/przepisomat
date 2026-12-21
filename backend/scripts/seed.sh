#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

node src/database/seed-cli.ts
