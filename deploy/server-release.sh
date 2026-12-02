#!/bin/bash
set -euo pipefail
NODE_V=v26.14.0
id hirebridge >/dev/null 2>&1 || sudo useradd --system --no-create-home --shell /usr/sbin/nologin hirebridge
sudo mkdir -p /opt/hirebridge360/releases
if [ ! -x /opt/hirebridge360/node ]; then
  curl -fsSL https://nodejs.org/dist/$NODE_V/node-$NODE_V-linux-x64.tar.xz -o /tmp/node.tar.xz
  sudo tar -xJf /tmp/node.tar.xz -C /opt/hirebridge360 --strip-components=2 node-$NODE_V-linux-x64/bin/node
  rm -f /tmp/node.tar.xz
fi
/opt/hirebridge360/node -v
REL=/opt/hirebridge360/releases/$(date +%Y%m%d%H%M%S)
sudo mkdir -p $REL && sudo tar -xzf /tmp/hb-release.tgz -C $REL && rm -f /tmp/hb-release.tgz
sudo chown -R root:root $REL
sudo ln -sfn $REL /opt/hirebridge360/current
if [ -f /tmp/hirebridge360.env ]; then sudo install -m 640 -o root -g hirebridge /tmp/hirebridge360.env /etc/hirebridge360.env && rm -f /tmp/hirebridge360.env; fi
sudo install -m 644 /tmp/hirebridge360.service /etc/systemd/system/hirebridge360.service
[ -f /etc/nginx/sites-available/hirebridge360 ] || sudo install -m 644 /tmp/hirebridge360.nginx /etc/nginx/sites-available/hirebridge360  # first install only; certbot edits it later
sudo ln -sfn /etc/nginx/sites-available/hirebridge360 /etc/nginx/sites-enabled/hirebridge360
sudo systemctl daemon-reload
sudo systemctl enable --now hirebridge360 && sudo systemctl restart hirebridge360
sudo nginx -t && sudo systemctl reload nginx
# keep the 3 newest releases
ls -1dt /opt/hirebridge360/releases/* | tail -n +4 | xargs -r sudo rm -rf
sleep 3
systemctl is-active hirebridge360
curl -s -o /dev/null -w "local app: %{http_code}\n" http://127.0.0.1:3000/
curl -sk -o /dev/null -w "via nginx (https): %{http_code}\n" --resolve hirebridge360.com:443:127.0.0.1 https://hirebridge360.com/
df -h / | tail -1
