# Putting the game online

| Part | Where | Address |
| --- | --- | --- |
| Front end | GitHub Pages | `https://shayannazemi.github.io/pantomime-extended/` |
| Backend | A small Ubuntu server, such as AWS Lightsail | A free name, such as `pantomime-api.duckdns.org` |

## 1. Create the server

In [Lightsail](https://lightsail.aws.amazon.com/), choose **Create instance**:

1. Region: the closest to your players
2. Platform **Linux/Unix**, blueprint **OS Only**, **Ubuntu 24.04 LTS**
3. A plan with 1 GB of memory and a public IPv4 address

Then open the instance's **Networking** tab:

1. **Attach a static IP**, so the address survives a restart
2. Under **IPv4 Firewall**, add a rule for **HTTPS (443)**. Keep HTTP (80), which is needed to get the certificate

## 2. Give it a name

On [DuckDNS](https://www.duckdns.org/), sign in, add a name, and set its IP to the static IP.

## 3. Start the backend

In Lightsail, press **Connect using SSH** and run:

```bash
git clone https://github.com/ShayanNazemi/pantomime-extended.git
cd pantomime-extended
sudo ./deploy/setup.sh
```

It asks for the server's name, the site's address and the Gemini key, and creates all the passwords itself. They are kept in `deploy/.env` on the server only.

Check it from your own computer. This should say `OK`:

```bash
curl https://pantomime-api.duckdns.org/healthz
```

## 4. Publish the front end

From the project folder on your computer, once:

```bash
gh api -X POST repos/ShayanNazemi/pantomime-extended/pages -f build_type=workflow
gh variable set API_DOMAIN --repo ShayanNazemi/pantomime-extended --body pantomime-api.duckdns.org
gh workflow run site.yml --repo ShayanNazemi/pantomime-extended
```

After that, every push to `persian-edition` publishes the site by itself.

## Looking after it

Run these on the server, in the `pantomime-extended` folder.

```bash
git pull && sudo ./deploy/setup.sh                  # update the backend
cd deploy && sudo docker compose logs --tail 50     # see what's happening
cd deploy && sudo docker compose ps                 # see what's running
```

To change the key or the daily AI limit, edit `deploy/.env` with `sudo nano deploy/.env` and run `setup.sh` again.

**Backups** are made daily in `deploy/backups` and kept for a week. They are on the same server, so download one now and then. To restore one, replacing everything in the database:

```bash
cd deploy
sudo docker compose stop graphql-engine
sudo sh -c 'docker compose exec -T postgres pg_restore -U postgres -d postgres --clean --if-exists < backups/2027-01-31.dump'
sudo docker compose start graphql-engine
```

## What is protected

- Only the game's API can be reached. The database, Hasura's console and its admin API can't.
- The API accepts only the queries the game uses ([the list](../graphql-server/metadata/query_collections.yaml)), and only from the site's address in browsers.
- At most 300 AI requests a day (`AI_DAILY_LIMIT`). After that, mystery cards come from the built-in list.
