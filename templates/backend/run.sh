#!/usr/bin/env bash
set -euo pipefail
cd -- "$(dirname -- "${BASH_SOURCE[0]}")"

usage() {
  printf '%s\n' 'Uso: [APP_ENV=dev|test|prod] ./run.sh {first|start|build|bash|mysql|sql|logs|stop|help}'
}

case "${1:-help}" in
  help|-h|--help) usage; exit 0 ;;
esac

environment="${APP_ENV:-dev}"
compose=(docker compose --env-file .env)
case "$environment" in
  dev) ;;
  test|prod)
    # Preserve the default Compose project for development; isolate other volumes.
    project="${COMPOSE_PROJECT_NAME:-$(basename "$PWD" | LC_ALL=C tr '[:upper:]' '[:lower:]' | LC_ALL=C tr -cd 'a-z0-9_-')}"
    project="${project#"${project%%[a-z0-9]*}"}"
    compose+=(-p "${project:-backend}-${environment}")
    ;;
  *) printf 'Entorno desconocido: %s\n' "$environment" >&2; usage >&2; exit 1 ;;
esac
compose+=(--env-file ".${environment}.env")

case "${1:-help}" in
  first) "${compose[@]}" up -d --build --wait ;;
  start) "${compose[@]}" up -d --wait ;;
  build) "${compose[@]}" build api ;;
  bash) "${compose[@]}" exec api bash ;;
  mysql) "${compose[@]}" exec db sh -c 'MYSQL_PWD="$MYSQL_PASSWORD" exec mysql -u "$MYSQL_USER" "$MYSQL_DATABASE"' ;;
  sql) "${compose[@]}" exec -T db sh -c 'MYSQL_PWD="$MYSQL_PASSWORD" exec mysql -u "$MYSQL_USER" "$MYSQL_DATABASE"' < sql/update/update.sql ;;
  logs) "${compose[@]}" logs -f ;;
  stop) "${compose[@]}" stop ;;
  *) usage >&2; exit 1 ;;
esac
