-- A pool of the phrases players wrote, for reuse later. The phrase is copied
-- here so it outlives its game. Who wrote it is not recorded.
CREATE TABLE "public"."player_phrases" (
  "id" uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  "card_id" uuid UNIQUE REFERENCES "public"."cards"("id") ON UPDATE RESTRICT ON DELETE SET NULL,
  "word" text NOT NULL,
  "stars" smallint, -- empty until the host rates it
  "created_at" timestamptz NOT NULL DEFAULT now(),
  "updated_at" timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT "player_phrases_stars_range" CHECK (stars BETWEEN 1 AND 5)
);

CREATE FUNCTION save_player_phrases() RETURNS TRIGGER AS
  $$
  BEGIN
    INSERT INTO player_phrases (card_id, word)
    SELECT id, word FROM cards
    WHERE game_id = NEW.id AND NOT is_ai AND is_allowed IS NOT FALSE
    ON CONFLICT (card_id) DO NOTHING;
    RETURN NULL;
  END;
  $$ LANGUAGE PLPGSQL;

CREATE TRIGGER save_player_phrases
  AFTER UPDATE ON games
  FOR EACH ROW
  WHEN (NEW.state = 'ended' AND OLD.state IS DISTINCT FROM NEW.state)
  EXECUTE PROCEDURE save_player_phrases();

CREATE FUNCTION set_player_phrases_updated_at() RETURNS TRIGGER AS
  $$
  BEGIN
    NEW.updated_at := now();
    RETURN NEW;
  END;
  $$ LANGUAGE PLPGSQL;

CREATE TRIGGER set_player_phrases_updated_at
  BEFORE UPDATE OF stars ON player_phrases
  FOR EACH ROW
  EXECUTE PROCEDURE set_player_phrases_updated_at();

-- Games that ended before this table existed
INSERT INTO player_phrases (card_id, word)
SELECT cards.id, cards.word FROM cards
JOIN games ON games.id = cards.game_id
WHERE games.state = 'ended' AND NOT cards.is_ai AND cards.is_allowed IS NOT FALSE;
