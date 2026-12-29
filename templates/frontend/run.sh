#!/usr/bin/env bash
set -euo pipefail
cd -- "$(dirname -- "${BASH_SOURCE[0]}")"

usage() {
  printf '%s\n' 'Uso: ./run.sh {first|start|build|bash|logs|stop|help}'
}

case "${1:-help}" in
  first) docker compose up -d --build --wait ;;
  start) docker compose up -d --force-recreate --wait ;;
  build) docker compose run --rm --no-deps --build frontend npm run build ;;
  bash) docker compose exec frontend bash ;;
  logs) docker compose logs -f ;;
  stop) docker compose stop ;;
  help|-h|--help) usage ;;
  *) usage >&2; exit 1 ;;
esac
