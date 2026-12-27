# پانتومیم تعمیم‌یافته

A Persian party guessing game in three rounds (describe it, one word, act it out), based on [Fishbowl](https://github.com/avimoondra/fishbowl) by Avinash Moondra. The game logic is the same. What's different:

- Persian, right to left, with its own look
- Skipped cards come back in the same turn once the player has seen all the others
- **Mystery cards (کارت‌های مرموز):** an AI slips a few words into the hat that nobody has seen, not even the host

## Run it locally

You need [Docker Desktop](https://www.docker.com/products/docker-desktop/).

```bash
cp actions-server/.env.local.sample actions-server/.env.local   # then paste your key into it
docker compose up --build
```

Open <http://localhost:3000>. If that port is taken, use `APP_PORT=3100 docker compose up --build` and open port 3100.

The key is free from [Google AI Studio](https://aistudio.google.com/apikey). Without one the game still works, and mystery cards come from a built-in list.

To start over with an empty database: `docker compose down --volumes`.

## Test one stage at a time

With the game running, this creates a ready-made four-player game at any stage and prints a link for each player:

```bash
node scripts/test-game.js            # list the stages
node scripts/test-game.js last-card  # e.g. one card before the end
node scripts/test-game.js all        # one game for every stage
```

The links use port 3100. For another port: `APP_URL=http://localhost:3000 node scripts/test-game.js end`.

## Test the AI prompt on its own

This sends the real prompt to the AI and shows the prompt, the raw reply, what was dropped, and the cards a game would get. Docker isn't needed.

```bash
node scripts/test-ai.js 10                    # 10 cards
node scripts/test-ai.js 10 --letter م         # all starting with one letter
node scripts/test-ai.js 10 --taken "سیب،چتر"   # as if players already wrote these
node scripts/test-ai.js 10 --good "صف نانوایی" --bad "سیستم عامل"  # pretend ratings
node scripts/test-ai.js 10 --prompt           # only print the prompt
```

If the game is running, the saved ratings are used, just as in a real game.

## Ratings

On the final page the host can give each AI card 1 to 5 stars, saved in the `ai_card_ratings` table. Later prompts include up to 15 random 5-star words as good examples and up to 15 random 1-star words as bad ones. With no such ratings, nothing is added. Ratings are shared by every game on the server.

When a game ends, the phrases its players wrote are copied to the `player_phrases` table, without who wrote them. The host can rate those too. Nothing uses this pool yet: it is there for reusing the good ones later.

## Automated tests

```bash
cd actions-server && npm test    # AI card logic; needs no Docker, network or key
node scripts/test-backend.js     # who may rate and add cards; needs the game running
```

## Put it online

See [deploy/README.md](deploy/README.md): the front end goes on GitHub Pages, the backend on a small server.

## Where things are

| Path | What it is |
| --- | --- |
| `app/src/locales/fa.json` | Every text players see |
| `app/src/theme.ts` | Colours and type |
| `actions-server/src/ai/prompt.ts` | The prompt that asks for the words |
| `actions-server/src/ai/fallbackWords.ts` | The built-in words |
| `graphql-server/` | Database migrations and permissions (Hasura) |

## How mystery cards work

When the host assigns teams (or starts a game with their own word list), the app calls the `addAiCards` action. The server asks the AI for spare words, drops unusable ones and any that match a player's word, and saves a random few. If the AI fails or runs short, the built-in list fills the gap and the host is told.

Only the number of words, some random topics and the optional starting letter are sent to the AI. Players' names and words are not.

Every card, mystery cards included, is sent to each player's browser during the game. The screen never shows them early, but someone could dig them out with developer tools.

Any API with an OpenAI-style `/chat/completions` endpoint can be used: set `AI_BASE_URL` and `AI_MODEL` in `.env.local`.

## Development

Use Node 16 for `app` and Node 22 for `actions-server`. After changing a `.graphql` file or the database, regenerate the types with `yarn gql-gen` in both folders while Docker is running. Then run `node scripts/update-allowlist.js`: online, the backend only accepts the queries on that list. Check your changes with `yarn lint`.

## License

MIT. See [LICENSE](LICENSE).
