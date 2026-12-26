-- The word is copied here so ratings outlive the game they came from.
CREATE TABLE "public"."ai_card_ratings" (
  "id" uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  "card_id" uuid UNIQUE REFERENCES "public"."cards"("id") ON UPDATE RESTRICT ON DELETE SET NULL,
  "word" text NOT NULL,
  "stars" smallint NOT NULL,
  "created_at" timestamptz NOT NULL DEFAULT now(),
  "updated_at" timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT "ai_card_ratings_stars_range" CHECK (stars BETWEEN 1 AND 5)
);

CREATE FUNCTION fill_ai_card_rating() RETURNS TRIGGER AS
  $$
  BEGIN
    IF TG_OP = 'INSERT' THEN
      -- Never taken from the client: this text ends up in the AI's prompt.
      NEW.word := (SELECT word FROM cards WHERE id = NEW.card_id);
    ELSIF NEW.stars <> OLD.stars THEN
      NEW.updated_at := now();
    END IF;
    RETURN NEW;
  END;
  $$ LANGUAGE PLPGSQL;

CREATE TRIGGER fill_ai_card_rating
  BEFORE INSERT OR UPDATE ON ai_card_ratings
  FOR EACH ROW
  EXECUTE PROCEDURE fill_ai_card_rating();
