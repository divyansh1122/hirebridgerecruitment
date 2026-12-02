#!/bin/bash
# Build HireBridge360 locally and release it to the EC2 server.
#
# Usage:  npm run deploy                 (code and content update)
#         ENV_FILE=path npm run deploy   (also replace /etc/hirebridge360.env)
#
# Needs: AWS CLI logged in to the account (aws login), ssh and scp.
# Access uses EC2 Instance Connect: a temporary key valid for 60 seconds,
# so no long-lived SSH key is stored anywhere.
set -euo pipefail

INSTANCE_ID="${INSTANCE_ID:-i-05939782a9033e6ae}"
HOST="${HOST:-13.235.38.13}"
REGION="${REGION:-ap-south-1}"
AWS_BIN="${AWS_BIN:-$(command -v aws || echo "/mnt/c/Program Files/Amazon/AWSCLIV2/aws.exe")}"

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT

echo "==> Building"
cd "$ROOT"
rm -rf .next
npx next build
mkdir -p "$WORK/release/.next"
cp -a .next/standalone/. "$WORK/release/"
cp -a .next/static "$WORK/release/.next/static"
cp -a public content "$WORK/release/"
rm -rf "$WORK/release/.data" "$WORK/release"/.env*
tar -C "$WORK/release" -czf "$WORK/hb-release.tgz" .

echo "==> Uploading"
ssh-keygen -q -t ed25519 -N "" -f "$WORK/key"
( cd /tmp && "$AWS_BIN" --region "$REGION" ec2-instance-connect send-ssh-public-key \
    --instance-id "$INSTANCE_ID" --instance-os-user ubuntu \
    --ssh-public-key "$(cat "$WORK/key.pub")" --output text >/dev/null )
SSH_OPTS=(-i "$WORK/key" -o StrictHostKeyChecking=accept-new -o UserKnownHostsFile="$WORK/known_hosts")
FILES=("$WORK/hb-release.tgz" deploy/hirebridge360.service deploy/hirebridge360.nginx deploy/server-release.sh)
[ -n "${ENV_FILE:-}" ] && FILES+=("$ENV_FILE")
scp -q "${SSH_OPTS[@]}" "${FILES[@]}" ubuntu@"$HOST":/tmp/
if [ -n "${ENV_FILE:-}" ] && [ "$(basename "$ENV_FILE")" != "hirebridge360.env" ]; then
  ssh "${SSH_OPTS[@]}" ubuntu@"$HOST" "mv /tmp/$(basename "$ENV_FILE") /tmp/hirebridge360.env"
fi

echo "==> Releasing"
ssh "${SSH_OPTS[@]}" ubuntu@"$HOST" 'bash /tmp/server-release.sh && rm -f /tmp/server-release.sh /tmp/hirebridge360.service /tmp/hirebridge360.nginx'
echo "==> Done"
