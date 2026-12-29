#!/usr/bin/env bash
set -euo pipefail

if [[ $# != 1 || ${1:-} != sql ]]; then
    printf 'Usage: bash run.sh sql\n' >&2
    exit 2
fi

cd -- "$(dirname -- "$0")"
mkdir -p out
rm -f out/database.sql out/insert.sql
npm run sql
test -s out/database.sql && test -s out/insert.sql
