ALTER TABLE "public"."games" ADD COLUMN "num_ai_cards" integer NOT NULL DEFAULT 5;
ALTER TABLE "public"."games" ADD CONSTRAINT "games_num_ai_cards_range" CHECK (num_ai_cards BETWEEN 0 AND 30);

-- AI cards belong to the game, not to a player.
ALTER TABLE "public"."cards" ADD COLUMN "is_ai" boolean NOT NULL DEFAULT false;
ALTER TABLE "public"."cards" ALTER COLUMN "player_id" DROP NOT NULL;
ALTER TABLE "public"."cards" ADD CONSTRAINT "cards_player_or_ai" CHECK (is_ai OR player_id IS NOT NULL);
