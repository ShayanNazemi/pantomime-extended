DELETE FROM "public"."turn_scorings" WHERE card_id IN (SELECT id FROM "public"."cards" WHERE is_ai);
DELETE FROM "public"."cards" WHERE is_ai;
ALTER TABLE "public"."cards" DROP CONSTRAINT "cards_player_or_ai";
ALTER TABLE "public"."cards" ALTER COLUMN "player_id" SET NOT NULL;
ALTER TABLE "public"."cards" DROP COLUMN "is_ai";
ALTER TABLE "public"."games" DROP CONSTRAINT "games_num_ai_cards_range";
ALTER TABLE "public"."games" DROP COLUMN "num_ai_cards";
