#!/usr/bin/env bash
# Sets up the backend on a fresh Ubuntu server. Run it again after `git pull`
# to update; your settings and data are kept.
#
#   sudo ./deploy/setup.sh
set -euo pipefail
cd "$(dirname "$0")"

if [ "$(id -u)" -ne 0 ]; then
  echo "Run it with sudo: sudo ./deploy/setup.sh"
  exit 1
fi

# 1. Settings: asked once, then kept in .env, which git ignores
if [ ! -f .env ]; then
  read -rp "Server name (like pantomime-api.duckdns.org): " api_domain
  if ! [[ "$api_domain" =~ ^[A-Za-z0-9.-]+\.[A-Za-z]+$ ]]; then
    echo "That should be only the name, without https:// or slashes."
    exit 1
  fi
  read -rp "Site address [https://shayannazemi.github.io]: " site_origin
  site_origin="${site_origin:-https://shayannazemi.github.io}"
  if ! [[ "$site_origin" =~ ^https://[A-Za-z0-9.-]+$ ]]; then
    echo "That should look like https://name.github.io, with nothing after it."
    exit 1
  fi
  read -rsp "Gemini key (hidden while you paste; empty for built-in words): " ai_key
  echo

  umask 077
  cat > .env.part <<SETTINGS
API_DOMAIN=$api_domain
SITE_ORIGIN=$site_origin
AI_API_KEY=$ai_key
AI_DAILY_LIMIT=300
POSTGRES_PASSWORD=$(openssl rand -hex 32)
HASURA_ADMIN_SECRET=$(openssl rand -hex 32)
JWT_KEY=$(openssl rand -hex 32)
SETTINGS
  mv .env.part .env
  umask 022
  echo "Saved to deploy/.env"
fi

# 2. Extra memory on disk, so building fits on a small server
if [ -z "$(swapon --show)" ]; then
  fallocate -l 2G /swapfile
  chmod 600 /swapfile
  mkswap /swapfile > /dev/null
  swapon /swapfile
  echo "/swapfile none swap sw 0 0" >> /etc/fstab
fi

# 3. Docker
if ! docker compose version > /dev/null 2>&1; then
  apt-get update
  apt-get install -y docker.io docker-compose-v2 docker-buildx
fi

# 4. Start. The API restarts each time, to load new permissions and migrations.
mkdir -p backups
docker compose up -d --build
docker compose restart graphql-engine

echo "Waiting for the game's API..."
for _ in $(seq 1 60); do
  if docker compose exec -T graphql-engine curl -fs localhost:8080/healthz > /dev/null 2>&1; then
    echo "The backend is running. Check it from your computer: https://$(sed -n 's/^API_DOMAIN=//p' .env)/healthz"
    exit 0
  fi
  sleep 2
done
echo "It didn't start. See what's wrong with: cd deploy && sudo docker compose logs --tail 50"
exit 1
