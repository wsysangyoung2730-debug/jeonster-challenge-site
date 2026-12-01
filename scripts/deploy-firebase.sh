#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
project="$(node -p "JSON.parse(require('fs').readFileSync('.firebaserc', 'utf8')).projects.default")"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT

# Use the installed CLI, or the pinned official npm package.
if command -v firebase >/dev/null 2>&1; then
  cli=(firebase)
else
  cli=(npx --yes firebase-tools@15.34.1)
fi

echo "Firebase 프로젝트 확인: $project"
if ! "${cli[@]}" projects:list --json > "$work/projects.json"; then
  if node -e 'const fs=require("node:fs"); try { const e=JSON.parse(fs.readFileSync(process.argv[1],"utf8")); process.exit(/authentication|log in|login|reauth|credential.*invalid/i.test(e.error || "") ? 0 : 1) } catch { process.exit(1) }' "$work/projects.json"; then
    "${cli[@]}" login --reauth --no-localhost
    "${cli[@]}" projects:list --json > "$work/projects.json"
  else
    echo "Firebase 프로젝트 목록을 조회할 수 없습니다. 네트워크와 CLI 연결을 확인하세요." >&2
    exit 1
  fi
fi

exists="$(node -e '
  const fs = require("node:fs");
  const response = JSON.parse(fs.readFileSync(process.argv[1], "utf8"));
  if (response.status !== "success" || !Array.isArray(response.result)) process.exit(1);
  console.log(response.result.some(project => project.projectId === process.argv[2]) ? "yes" : "no");
' "$work/projects.json" "$project")"
if [[ "$exists" == no ]]; then
  "${cli[@]}" projects:create "$project" --display-name "Jeonster" --non-interactive
fi

# firebase.json builds dist immediately before the Hosting upload.
"${cli[@]}" deploy --only hosting --project "$project" --non-interactive
origin="https://${project}.web.app"
routes=(
  '' 'projects/jeonster/' 'projects/jeonster-lab/' 'projects/jeonster-counter/'
  'projects/jeonster/privacy/' 'projects/jeonster-counter/privacy/'
)
paths=()
for lang in '' 'en/'; do
  for route in "${routes[@]}"; do
    paths+=("${lang}${route}")
  done
done
for route in "${paths[@]}"; do
  page_url="$origin/$route"
  redirect="$(curl --fail --silent --show-error --retry 3 -o /dev/null \
    -w '%{http_code} %{redirect_url}' "${page_url}index.html")"
  if [[ "$redirect" != "301 $page_url" ]]; then
    echo "이전 주소의 이동 경로를 확인하세요: ${page_url}index.html ($redirect)" >&2
    exit 1
  fi
  status="$(curl --fail --silent --show-error --retry 3 -D "$work/headers" \
    -w '%{http_code}' "$page_url" -o "$work/page.html")"
  if [[ "$status" != 200 ]] || ! grep -Eiq '^cache-control:.*no-cache' "$work/headers"; then
    echo "공개 페이지의 응답 또는 캐시 설정을 확인하세요: $page_url" >&2
    exit 1
  fi
  if ! cmp -s "dist/${route}index.html" "$work/page.html"; then
    echo "배포 응답이 이번 빌드와 일치하지 않습니다: $origin/$route" >&2
    exit 1
  fi
done
printf '\n공개 확인 완료 (%d페이지): %s/\n' "${#paths[@]}" "$origin"
