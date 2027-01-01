#!/usr/bin/env bash
set -euo pipefail

usage() {
  cat <<'EOF'
Pakai:
  bash scripts/deploy.sh prod [--dry-run]

Menyalin hasil build web dari repo app Walsan (../flutter_syathiby_walsan/build/web-prod)
ke repo artefak ini, lalu mengunggahnya ke server Hestia walsan.syathiby.id.

Yang dibutuhkan:
  1. Build sudah ada di ../flutter_syathiby_walsan/build/web-prod
     (fvm flutter build web --release --base-href / --dart-define=FLAVOR=prod
      --output build/web-prod, lalu tool/set_build_stamp.py dan tool/versi_font_web.py)
  2. Skrip deploy workspace di ../../work/scripts/deploy-web-hestia.sh

Berkas .env yang berisi kunci asli tidak boleh ikut ter-commit: setelah menyalin,
placeholder assets/.env di repo ini dipulihkan.
EOF
}

ENVIRONMENT=""
DRY_RUN=0
for arg in "$@"; do
  case "$arg" in
    prod) ENVIRONMENT="prod" ;;
    --dry-run) DRY_RUN=1 ;;
    -h|--help) usage; exit 0 ;;
    *) echo "Argumen tidak dikenal: $arg" >&2; exit 2 ;;
  esac
done

if [ "$ENVIRONMENT" != "prod" ]; then
  echo "Lingkungan wajib: prod" >&2
  usage >&2
  exit 2
fi

REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
WORKSPACE="$(cd "${REPO_DIR}/../.." && pwd)"
APP_DIR="${WORKSPACE}/apps/flutter_syathiby_walsan"
BUILD="${APP_DIR}/build/web-prod"
DOMAIN="walsan.syathiby.id"
DEPLOY_SCRIPT="${WORKSPACE}/work/scripts/deploy-web-hestia.sh"

if [ ! -f "${BUILD}/index.html" ]; then
  echo "Build belum ada: ${BUILD}" >&2
  echo "Bangun dulu di repo app: cd ${APP_DIR} && fvm flutter build web --release --base-href / --dart-define=FLAVOR=prod --output build/web-prod" >&2
  exit 2
fi

if [ ! -f "${DEPLOY_SCRIPT}" ]; then
  echo "Skrip deploy workspace tidak ada: ${DEPLOY_SCRIPT}" >&2
  exit 2
fi

echo "== Rencana =="
echo "  build     : ${BUILD}"
echo "  server    : ${DOMAIN} (folder web publik Hestia)"
echo "  repo      : ${REPO_DIR}"

if [ "$DRY_RUN" -eq 1 ]; then
  echo "Dry-run: tidak ada yang dijalankan."
  exit 0
fi

echo "== 1. Salin bundle ke repo artefak =="
cd "${REPO_DIR}"
rm -rf assets canvaskit icons splash
tar -cf - -C "${BUILD}" . | tar -xf - -C "${REPO_DIR}"
if git ls-files --error-unmatch assets/.env >/dev/null 2>&1; then
  git checkout -- assets/.env
  echo "  placeholder assets/.env dipulihkan (kunci asli tidak ikut ter-commit)"
fi

echo "== 2. Deploy ke server =="
bash "${DEPLOY_SCRIPT}" "${DOMAIN}" "${BUILD}"

echo "== 3. Verifikasi =="
curl -s -o /dev/null -w "halaman: %{http_code}\n" "https://${DOMAIN}/"
curl -s "https://${DOMAIN}/version.json" | grep -o '"buildStamp":[^,]*'
curl -sI "https://${DOMAIN}/main.dart.js" | grep -iE "^(cache-control|cf-cache-status)"

echo "== 4. Commit repo artefak (manual) =="
echo "  git status --short && git diff --stat"
echo "  Salin isi build ke repo ini sudah dilakukan di langkah 1."
echo "  Commit di branch dev, lalu fast-forward main ke dev, lalu push keduanya."
echo "  Jangan ikut commit berkas .env yang berisi kunci asli."
echo "  Catatan: git status bisa menampilkan M untuk berkas yang isinya sama (line ending); git add akan mengabaikannya."
