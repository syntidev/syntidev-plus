#!/usr/bin/env bash
# Deploy de synti.dev en el VPS.
#   scripts/deploy.sh               trae origin/main, compila aparte y cambia dist
#   scripts/deploy.sh --rollback    vuelve a la versión anterior
#   SCHEMA_APPLIED=1 ...            no corre migraciones (ya aplicadas a mano)
#   FORCE=1 ...                     recompila aunque no haya commits nuevos
# Las migraciones NO se deshacen con el rollback: deben ser compatibles hacia atrás.
set -euo pipefail

APP_DIR="${APP_DIR:-/var/www/syntidev}"
LOCK="${LOCK:-/var/lock/syntidev-deploy.lock}"
LOG="$APP_DIR/.deploy.log"
RETORNO="$APP_DIR/.deploy-return"   # commit que corresponde a dist-prev
APP="syntidev"
URL="${URL:-http://127.0.0.1:3005/}"
ESPERA="${ESPERA:-3}"

PREVIO=""
PENDIENTE_DE_REVERTIR=0

paso() { echo "[$(date '+%F %T')] $*"; }
morir() { paso "ERROR: $*"; exit 1; }

sano() {
  local intento
  for intento in 1 2 3; do
    sleep "$ESPERA"
    curl -fsS -o /dev/null --max-time 10 "$URL" && return 0
    paso "healthcheck: intento $intento falló"
  done
  return 1
}

reiniciar() { pm2 restart "$APP" --update-env; }

dependencias() {
  npm ci
  if [ -f prisma/schema.prisma ]; then npx prisma generate; fi
}

arbol_limpio() {
  [ -z "$(git status --porcelain --untracked-files=no)" ] || morir "hay cambios sin commit en el VPS; revisarlos a mano (nunca git stash)"
}

al_salir() {
  local codigo=$?
  # Falló antes de publicar: el código vuelve a coincidir con el dist que está sirviendo
  if [ "$PENDIENTE_DE_REVERTIR" = 1 ]; then
    paso "revirtiendo el código a $PREVIO"
    git reset --hard "$PREVIO" || paso "AVISO: no se pudo revertir el código"
    dependencias || paso "AVISO: revisar node_modules a mano"
  fi
  rm -f "$LOCK"
  exit "$codigo"
}

tomar_lock() {
  ( set -o noclobber; : > "$LOCK" ) 2>/dev/null || morir "ya hay un deploy en curso ($LOCK)"
  trap al_salir EXIT
}

volver_atras() {
  [ -d dist-prev ] || morir "no existe dist-prev"
  [ -s "$RETORNO" ] || morir "no existe el commit de retorno ($RETORNO)"
  arbol_limpio
  local destino
  destino="$(cat "$RETORNO")"
  paso "rollback a $destino"
  rm -rf dist-malo
  if [ -d dist ]; then mv dist dist-malo; fi
  mv dist-prev dist
  git reset --hard "$destino"
  dependencias
  reiniciar
  sano || morir "el sitio sigue sin responder tras el rollback"
  rm -rf dist-malo
  paso "rollback terminado"
}

desplegar() {
  arbol_limpio
  git fetch origin

  PREVIO="$(git rev-parse HEAD)"    # PUNTO DE RETORNO: antes del merge
  paso "punto de retorno: $PREVIO"
  if ! git merge origin/main --no-ff --no-edit; then
    git merge --abort || true
    morir "conflicto al hacer merge"
  fi
  if [ "$(git rev-parse HEAD)" = "$PREVIO" ] && [ -d dist ] && [ "${FORCE:-0}" != 1 ]; then
    paso "nada nuevo que desplegar (FORCE=1 para recompilar)"
    return 0
  fi
  PENDIENTE_DE_REVERTIR=1

  dependencias
  if [ "${SCHEMA_APPLIED:-0}" = 1 ]; then
    paso "migraciones omitidas (SCHEMA_APPLIED=1)"
  elif [ -f prisma/schema.prisma ]; then
    npx prisma migrate deploy       # nunca db push
  else
    paso "sin prisma/schema.prisma: no hay migraciones"
  fi

  rm -rf dist-build
  npx astro build --outDir dist-build   # el sitio sigue sirviendo dist

  rm -rf dist-prev
  if [ -d dist ]; then mv dist dist-prev; fi
  mv dist-build dist
  echo "$PREVIO" > "$RETORNO"
  PENDIENTE_DE_REVERTIR=0

  if reiniciar && sano; then
    paso "publicado $(git rev-parse --short HEAD)"
    return 0
  fi

  paso "la versión nueva no responde: restaurando la anterior"
  [ -d dist-prev ] || morir "no hay dist-prev para restaurar"
  rm -rf dist
  mv dist-prev dist
  PENDIENTE_DE_REVERTIR=1           # al_salir devuelve el código a $PREVIO
  reiniciar
  sano || paso "AVISO: tampoco responde la versión anterior"
  exit 1
}

main() {
  cd "$APP_DIR"
  exec > >(tee -a "$LOG") 2>&1
  tomar_lock
  case "${1:-}" in
    "") desplegar ;;
    --rollback) volver_atras ;;
    *) morir "opción desconocida: $1" ;;
  esac
}

# Todo dentro de main: el merge puede cambiar este mismo archivo mientras corre
main "$@"
exit
