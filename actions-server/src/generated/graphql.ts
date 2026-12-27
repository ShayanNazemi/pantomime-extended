import { GraphQLClient } from 'graphql-request';
import { print } from 'graphql';
import { GraphQLError } from 'graphql-request/dist/types';
import { Headers } from 'graphql-request/dist/types.dom';
import gql from 'graphql-tag';
export type Maybe<T> = T | null;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: string;
  String: string;
  Boolean: boolean;
  Int: number;
  Float: number;
  jsonb: any;
  smallint: any;
  timestamptz: any;
  uuid: any;
};

/** Boolean expression to compare columns of type "Boolean". All fields are combined with logical 'AND'. */
export type BooleanComparisonExp = {
  _eq?: Maybe<Scalars['Boolean']>;
  _gt?: Maybe<Scalars['Boolean']>;
  _gte?: Maybe<Scalars['Boolean']>;
  _in?: Maybe<Array<Scalars['Boolean']>>;
  _is_null?: Maybe<Scalars['Boolean']>;
  _lt?: Maybe<Scalars['Boolean']>;
  _lte?: Maybe<Scalars['Boolean']>;
  _neq?: Maybe<Scalars['Boolean']>;
  _nin?: Maybe<Array<Scalars['Boolean']>>;
};

/** Boolean expression to compare columns of type "Int". All fields are combined with logical 'AND'. */
export type IntComparisonExp = {
  _eq?: Maybe<Scalars['Int']>;
  _gt?: Maybe<Scalars['Int']>;
  _gte?: Maybe<Scalars['Int']>;
  _in?: Maybe<Array<Scalars['Int']>>;
  _is_null?: Maybe<Scalars['Boolean']>;
  _lt?: Maybe<Scalars['Int']>;
  _lte?: Maybe<Scalars['Int']>;
  _neq?: Maybe<Scalars['Int']>;
  _nin?: Maybe<Array<Scalars['Int']>>;
};

/** Boolean expression to compare columns of type "String". All fields are combined with logical 'AND'. */
export type StringComparisonExp = {
  _eq?: Maybe<Scalars['String']>;
  _gt?: Maybe<Scalars['String']>;
  _gte?: Maybe<Scalars['String']>;
  /** does the column match the given case-insensitive pattern */
  _ilike?: Maybe<Scalars['String']>;
  _in?: Maybe<Array<Scalars['String']>>;
  /** does the column match the given POSIX regular expression, case insensitive */
  _iregex?: Maybe<Scalars['String']>;
  _is_null?: Maybe<Scalars['Boolean']>;
  /** does the column match the given pattern */
  _like?: Maybe<Scalars['String']>;
  _lt?: Maybe<Scalars['String']>;
  _lte?: Maybe<Scalars['String']>;
  _neq?: Maybe<Scalars['String']>;
  /** does the column NOT match the given case-insensitive pattern */
  _nilike?: Maybe<Scalars['String']>;
  _nin?: Maybe<Array<Scalars['String']>>;
  /** does the column NOT match the given POSIX regular expression, case insensitive */
  _niregex?: Maybe<Scalars['String']>;
  /** does the column NOT match the given pattern */
  _nlike?: Maybe<Scalars['String']>;
  /** does the column NOT match the given POSIX regular expression, case sensitive */
  _nregex?: Maybe<Scalars['String']>;
  /** does the column NOT match the given SQL regular expression */
  _nsimilar?: Maybe<Scalars['String']>;
  /** does the column match the given POSIX regular expression, case sensitive */
  _regex?: Maybe<Scalars['String']>;
  /** does the column match the given SQL regular expression */
  _similar?: Maybe<Scalars['String']>;
};

export type AddAiCardsOutput = {
  added: Scalars['Int'];
  source: Scalars['String'];
};

/** columns and relationships of "ai_card_ratings" */
export type AiCardRatings = {
  /** An object relationship */
  card?: Maybe<Cards>;
  card_id?: Maybe<Scalars['uuid']>;
  created_at: Scalars['timestamptz'];
  id: Scalars['uuid'];
  stars: Scalars['smallint'];
  updated_at: Scalars['timestamptz'];
  word: Scalars['String'];
};

/** aggregated selection of "ai_card_ratings" */
export type AiCardRatingsAggregate = {
  aggregate?: Maybe<AiCardRatingsAggregateFields>;
  nodes: Array<AiCardRatings>;
};

/** aggregate fields of "ai_card_ratings" */
export type AiCardRatingsAggregateFields = {
  avg?: Maybe<AiCardRatingsAvgFields>;
  count: Scalars['Int'];
  max?: Maybe<AiCardRatingsMaxFields>;
  min?: Maybe<AiCardRatingsMinFields>;
  stddev?: Maybe<AiCardRatingsStddevFields>;
  stddev_pop?: Maybe<AiCardRatingsStddevPopFields>;
  stddev_samp?: Maybe<AiCardRatingsStddevSampFields>;
  sum?: Maybe<AiCardRatingsSumFields>;
  var_pop?: Maybe<AiCardRatingsVarPopFields>;
  var_samp?: Maybe<AiCardRatingsVarSampFields>;
  variance?: Maybe<AiCardRatingsVarianceFields>;
};


/** aggregate fields of "ai_card_ratings" */
export type AiCardRatingsAggregateFieldsCountArgs = {
  columns?: Maybe<Array<AiCardRatingsSelectColumn>>;
  distinct?: Maybe<Scalars['Boolean']>;
};

/** aggregate avg on columns */
export type AiCardRatingsAvgFields = {
  stars?: Maybe<Scalars['Float']>;
};

/** Boolean expression to filter rows from the table "ai_card_ratings". All fields are combined with a logical 'AND'. */
export type AiCardRatingsBoolExp = {
  _and?: Maybe<Array<AiCardRatingsBoolExp>>;
  _not?: Maybe<AiCardRatingsBoolExp>;
  _or?: Maybe<Array<AiCardRatingsBoolExp>>;
  card?: Maybe<CardsBoolExp>;
  card_id?: Maybe<UuidComparisonExp>;
  created_at?: Maybe<TimestamptzComparisonExp>;
  id?: Maybe<UuidComparisonExp>;
  stars?: Maybe<SmallintComparisonExp>;
  updated_at?: Maybe<TimestamptzComparisonExp>;
  word?: Maybe<StringComparisonExp>;
};

/** unique or primary key constraints on table "ai_card_ratings" */
export enum AiCardRatingsConstraint {
  /** unique or primary key constraint on columns "card_id" */
  AiCardRatingsCardIdKey = 'ai_card_ratings_card_id_key',
  /** unique or primary key constraint on columns "id" */
  AiCardRatingsPkey = 'ai_card_ratings_pkey'
}

/** input type for incrementing numeric columns in table "ai_card_ratings" */
export type AiCardRatingsIncInput = {
  stars?: Maybe<Scalars['smallint']>;
};

/** input type for inserting data into table "ai_card_ratings" */
export type AiCardRatingsInsertInput = {
  card?: Maybe<CardsObjRelInsertInput>;
  card_id?: Maybe<Scalars['uuid']>;
  created_at?: Maybe<Scalars['timestamptz']>;
  id?: Maybe<Scalars['uuid']>;
  stars?: Maybe<Scalars['smallint']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  word?: Maybe<Scalars['String']>;
};

/** aggregate max on columns */
export type AiCardRatingsMaxFields = {
  card_id?: Maybe<Scalars['uuid']>;
  created_at?: Maybe<Scalars['timestamptz']>;
  id?: Maybe<Scalars['uuid']>;
  stars?: Maybe<Scalars['smallint']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  word?: Maybe<Scalars['String']>;
};

/** aggregate min on columns */
export type AiCardRatingsMinFields = {
  card_id?: Maybe<Scalars['uuid']>;
  created_at?: Maybe<Scalars['timestamptz']>;
  id?: Maybe<Scalars['uuid']>;
  stars?: Maybe<Scalars['smallint']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  word?: Maybe<Scalars['String']>;
};

/** response of any mutation on the table "ai_card_ratings" */
export type AiCardRatingsMutationResponse = {
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int'];
  /** data from the rows affected by the mutation */
  returning: Array<AiCardRatings>;
};

/** on_conflict condition type for table "ai_card_ratings" */
export type AiCardRatingsOnConflict = {
  constraint: AiCardRatingsConstraint;
  update_columns?: Array<AiCardRatingsUpdateColumn>;
  where?: Maybe<AiCardRatingsBoolExp>;
};

/** Ordering options when selecting data from "ai_card_ratings". */
export type AiCardRatingsOrderBy = {
  card?: Maybe<CardsOrderBy>;
  card_id?: Maybe<OrderBy>;
  created_at?: Maybe<OrderBy>;
  id?: Maybe<OrderBy>;
  stars?: Maybe<OrderBy>;
  updated_at?: Maybe<OrderBy>;
  word?: Maybe<OrderBy>;
};

/** primary key columns input for table: ai_card_ratings */
export type AiCardRatingsPkColumnsInput = {
  id: Scalars['uuid'];
};

/** select columns of table "ai_card_ratings" */
export enum AiCardRatingsSelectColumn {
  /** column name */
  CardId = 'card_id',
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  Id = 'id',
  /** column name */
  Stars = 'stars',
  /** column name */
  UpdatedAt = 'updated_at',
  /** column name */
  Word = 'word'
}

/** input type for updating data in table "ai_card_ratings" */
export type AiCardRatingsSetInput = {
  card_id?: Maybe<Scalars['uuid']>;
  created_at?: Maybe<Scalars['timestamptz']>;
  id?: Maybe<Scalars['uuid']>;
  stars?: Maybe<Scalars['smallint']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  word?: Maybe<Scalars['String']>;
};

/** aggregate stddev on columns */
export type AiCardRatingsStddevFields = {
  stars?: Maybe<Scalars['Float']>;
};

/** aggregate stddev_pop on columns */
export type AiCardRatingsStddevPopFields = {
  stars?: Maybe<Scalars['Float']>;
};

/** aggregate stddev_samp on columns */
export type AiCardRatingsStddevSampFields = {
  stars?: Maybe<Scalars['Float']>;
};

/** Streaming cursor of the table "ai_card_ratings" */
export type AiCardRatingsStreamCursorInput = {
  /** Stream column input with initial value */
  initial_value: AiCardRatingsStreamCursorValueInput;
  /** cursor ordering */
  ordering?: Maybe<CursorOrdering>;
};

/** Initial value of the column from where the streaming should start */
export type AiCardRatingsStreamCursorValueInput = {
  card_id?: Maybe<Scalars['uuid']>;
  created_at?: Maybe<Scalars['timestamptz']>;
  id?: Maybe<Scalars['uuid']>;
  stars?: Maybe<Scalars['smallint']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  word?: Maybe<Scalars['String']>;
};

/** aggregate sum on columns */
export type AiCardRatingsSumFields = {
  stars?: Maybe<Scalars['smallint']>;
};

/** update columns of table "ai_card_ratings" */
export enum AiCardRatingsUpdateColumn {
  /** column name */
  CardId = 'card_id',
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  Id = 'id',
  /** column name */
  Stars = 'stars',
  /** column name */
  UpdatedAt = 'updated_at',
  /** column name */
  Word = 'word'
}

export type AiCardRatingsUpdates = {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: Maybe<AiCardRatingsIncInput>;
  /** sets the columns of the filtered rows to the given values */
  _set?: Maybe<AiCardRatingsSetInput>;
  /** filter the rows which have to be updated */
  where: AiCardRatingsBoolExp;
};

/** aggregate var_pop on columns */
export type AiCardRatingsVarPopFields = {
  stars?: Maybe<Scalars['Float']>;
};

/** aggregate var_samp on columns */
export type AiCardRatingsVarSampFields = {
  stars?: Maybe<Scalars['Float']>;
};

/** aggregate variance on columns */
export type AiCardRatingsVarianceFields = {
  stars?: Maybe<Scalars['Float']>;
};

/** columns and relationships of "cards" */
export type Cards = {
  created_at: Scalars['timestamptz'];
  /** An object relationship */
  game: Games;
  game_id: Scalars['uuid'];
  id: Scalars['uuid'];
  is_ai: Scalars['Boolean'];
  is_allowed?: Maybe<Scalars['Boolean']>;
  player_id?: Maybe<Scalars['uuid']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  word: Scalars['String'];
};

/** aggregated selection of "cards" */
export type CardsAggregate = {
  aggregate?: Maybe<CardsAggregateFields>;
  nodes: Array<Cards>;
};

export type CardsAggregateBoolExp = {
  bool_and?: Maybe<CardsAggregateBoolExpBoolAnd>;
  bool_or?: Maybe<CardsAggregateBoolExpBoolOr>;
  count?: Maybe<CardsAggregateBoolExpCount>;
};

export type CardsAggregateBoolExpBoolAnd = {
  arguments: CardsSelectColumnCardsAggregateBoolExpBoolAndArgumentsColumns;
  distinct?: Maybe<Scalars['Boolean']>;
  filter?: Maybe<CardsBoolExp>;
  predicate: BooleanComparisonExp;
};

export type CardsAggregateBoolExpBoolOr = {
  arguments: CardsSelectColumnCardsAggregateBoolExpBoolOrArgumentsColumns;
  distinct?: Maybe<Scalars['Boolean']>;
  filter?: Maybe<CardsBoolExp>;
  predicate: BooleanComparisonExp;
};

export type CardsAggregateBoolExpCount = {
  arguments?: Maybe<Array<CardsSelectColumn>>;
  distinct?: Maybe<Scalars['Boolean']>;
  filter?: Maybe<CardsBoolExp>;
  predicate: IntComparisonExp;
};

/** aggregate fields of "cards" */
export type CardsAggregateFields = {
  count: Scalars['Int'];
  max?: Maybe<CardsMaxFields>;
  min?: Maybe<CardsMinFields>;
};


/** aggregate fields of "cards" */
export type CardsAggregateFieldsCountArgs = {
  columns?: Maybe<Array<CardsSelectColumn>>;
  distinct?: Maybe<Scalars['Boolean']>;
};

/** order by aggregate values of table "cards" */
export type CardsAggregateOrderBy = {
  count?: Maybe<OrderBy>;
  max?: Maybe<CardsMaxOrderBy>;
  min?: Maybe<CardsMinOrderBy>;
};

/** input type for inserting array relation for remote table "cards" */
export type CardsArrRelInsertInput = {
  data: Array<CardsInsertInput>;
  /** upsert condition */
  on_conflict?: Maybe<CardsOnConflict>;
};

/** Boolean expression to filter rows from the table "cards". All fields are combined with a logical 'AND'. */
export type CardsBoolExp = {
  _and?: Maybe<Array<CardsBoolExp>>;
  _not?: Maybe<CardsBoolExp>;
  _or?: Maybe<Array<CardsBoolExp>>;
  created_at?: Maybe<TimestamptzComparisonExp>;
  game?: Maybe<GamesBoolExp>;
  game_id?: Maybe<UuidComparisonExp>;
  id?: Maybe<UuidComparisonExp>;
  is_ai?: Maybe<BooleanComparisonExp>;
  is_allowed?: Maybe<BooleanComparisonExp>;
  player_id?: Maybe<UuidComparisonExp>;
  updated_at?: Maybe<TimestamptzComparisonExp>;
  word?: Maybe<StringComparisonExp>;
};

/** unique or primary key constraints on table "cards" */
export enum CardsConstraint {
  /** unique or primary key constraint on columns "id" */
  CardsPkey = 'cards_pkey'
}

/** input type for inserting data into table "cards" */
export type CardsInsertInput = {
  created_at?: Maybe<Scalars['timestamptz']>;
  game?: Maybe<GamesObjRelInsertInput>;
  game_id?: Maybe<Scalars['uuid']>;
  id?: Maybe<Scalars['uuid']>;
  is_ai?: Maybe<Scalars['Boolean']>;
  is_allowed?: Maybe<Scalars['Boolean']>;
  player_id?: Maybe<Scalars['uuid']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  word?: Maybe<Scalars['String']>;
};

/** aggregate max on columns */
export type CardsMaxFields = {
  created_at?: Maybe<Scalars['timestamptz']>;
  game_id?: Maybe<Scalars['uuid']>;
  id?: Maybe<Scalars['uuid']>;
  player_id?: Maybe<Scalars['uuid']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  word?: Maybe<Scalars['String']>;
};

/** order by max() on columns of table "cards" */
export type CardsMaxOrderBy = {
  created_at?: Maybe<OrderBy>;
  game_id?: Maybe<OrderBy>;
  id?: Maybe<OrderBy>;
  player_id?: Maybe<OrderBy>;
  updated_at?: Maybe<OrderBy>;
  word?: Maybe<OrderBy>;
};

/** aggregate min on columns */
export type CardsMinFields = {
  created_at?: Maybe<Scalars['timestamptz']>;
  game_id?: Maybe<Scalars['uuid']>;
  id?: Maybe<Scalars['uuid']>;
  player_id?: Maybe<Scalars['uuid']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  word?: Maybe<Scalars['String']>;
};

/** order by min() on columns of table "cards" */
export type CardsMinOrderBy = {
  created_at?: Maybe<OrderBy>;
  game_id?: Maybe<OrderBy>;
  id?: Maybe<OrderBy>;
  player_id?: Maybe<OrderBy>;
  updated_at?: Maybe<OrderBy>;
  word?: Maybe<OrderBy>;
};

/** response of any mutation on the table "cards" */
export type CardsMutationResponse = {
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int'];
  /** data from the rows affected by the mutation */
  returning: Array<Cards>;
};

/** input type for inserting object relation for remote table "cards" */
export type CardsObjRelInsertInput = {
  data: CardsInsertInput;
  /** upsert condition */
  on_conflict?: Maybe<CardsOnConflict>;
};

/** on_conflict condition type for table "cards" */
export type CardsOnConflict = {
  constraint: CardsConstraint;
  update_columns?: Array<CardsUpdateColumn>;
  where?: Maybe<CardsBoolExp>;
};

/** Ordering options when selecting data from "cards". */
export type CardsOrderBy = {
  created_at?: Maybe<OrderBy>;
  game?: Maybe<GamesOrderBy>;
  game_id?: Maybe<OrderBy>;
  id?: Maybe<OrderBy>;
  is_ai?: Maybe<OrderBy>;
  is_allowed?: Maybe<OrderBy>;
  player_id?: Maybe<OrderBy>;
  updated_at?: Maybe<OrderBy>;
  word?: Maybe<OrderBy>;
};

/** primary key columns input for table: cards */
export type CardsPkColumnsInput = {
  id: Scalars['uuid'];
};

/** select columns of table "cards" */
export enum CardsSelectColumn {
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  GameId = 'game_id',
  /** column name */
  Id = 'id',
  /** column name */
  IsAi = 'is_ai',
  /** column name */
  IsAllowed = 'is_allowed',
  /** column name */
  PlayerId = 'player_id',
  /** column name */
  UpdatedAt = 'updated_at',
  /** column name */
  Word = 'word'
}

/** select "cards_aggregate_bool_exp_bool_and_arguments_columns" columns of table "cards" */
export enum CardsSelectColumnCardsAggregateBoolExpBoolAndArgumentsColumns {
  /** column name */
  IsAi = 'is_ai',
  /** column name */
  IsAllowed = 'is_allowed'
}

/** select "cards_aggregate_bool_exp_bool_or_arguments_columns" columns of table "cards" */
export enum CardsSelectColumnCardsAggregateBoolExpBoolOrArgumentsColumns {
  /** column name */
  IsAi = 'is_ai',
  /** column name */
  IsAllowed = 'is_allowed'
}

/** input type for updating data in table "cards" */
export type CardsSetInput = {
  created_at?: Maybe<Scalars['timestamptz']>;
  game_id?: Maybe<Scalars['uuid']>;
  id?: Maybe<Scalars['uuid']>;
  is_ai?: Maybe<Scalars['Boolean']>;
  is_allowed?: Maybe<Scalars['Boolean']>;
  player_id?: Maybe<Scalars['uuid']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  word?: Maybe<Scalars['String']>;
};

/** Streaming cursor of the table "cards" */
export type CardsStreamCursorInput = {
  /** Stream column input with initial value */
  initial_value: CardsStreamCursorValueInput;
  /** cursor ordering */
  ordering?: Maybe<CursorOrdering>;
};

/** Initial value of the column from where the streaming should start */
export type CardsStreamCursorValueInput = {
  created_at?: Maybe<Scalars['timestamptz']>;
  game_id?: Maybe<Scalars['uuid']>;
  id?: Maybe<Scalars['uuid']>;
  is_ai?: Maybe<Scalars['Boolean']>;
  is_allowed?: Maybe<Scalars['Boolean']>;
  player_id?: Maybe<Scalars['uuid']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  word?: Maybe<Scalars['String']>;
};

/** update columns of table "cards" */
export enum CardsUpdateColumn {
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  GameId = 'game_id',
  /** column name */
  Id = 'id',
  /** column name */
  IsAi = 'is_ai',
  /** column name */
  IsAllowed = 'is_allowed',
  /** column name */
  PlayerId = 'player_id',
  /** column name */
  UpdatedAt = 'updated_at',
  /** column name */
  Word = 'word'
}

export type CardsUpdates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: Maybe<CardsSetInput>;
  /** filter the rows which have to be updated */
  where: CardsBoolExp;
};

/** ordering argument of a cursor */
export enum CursorOrdering {
  /** ascending ordering of the cursor */
  Asc = 'ASC',
  /** descending ordering of the cursor */
  Desc = 'DESC'
}

/** columns and relationships of "game_card_play_style" */
export type GameCardPlayStyle = {
  value: Scalars['String'];
};

/** aggregated selection of "game_card_play_style" */
export type GameCardPlayStyleAggregate = {
  aggregate?: Maybe<GameCardPlayStyleAggregateFields>;
  nodes: Array<GameCardPlayStyle>;
};

/** aggregate fields of "game_card_play_style" */
export type GameCardPlayStyleAggregateFields = {
  count: Scalars['Int'];
  max?: Maybe<GameCardPlayStyleMaxFields>;
  min?: Maybe<GameCardPlayStyleMinFields>;
};


/** aggregate fields of "game_card_play_style" */
export type GameCardPlayStyleAggregateFieldsCountArgs = {
  columns?: Maybe<Array<GameCardPlayStyleSelectColumn>>;
  distinct?: Maybe<Scalars['Boolean']>;
};

/** Boolean expression to filter rows from the table "game_card_play_style". All fields are combined with a logical 'AND'. */
export type GameCardPlayStyleBoolExp = {
  _and?: Maybe<Array<GameCardPlayStyleBoolExp>>;
  _not?: Maybe<GameCardPlayStyleBoolExp>;
  _or?: Maybe<Array<GameCardPlayStyleBoolExp>>;
  value?: Maybe<StringComparisonExp>;
};

/** unique or primary key constraints on table "game_card_play_style" */
export enum GameCardPlayStyleConstraint {
  /** unique or primary key constraint on columns "value" */
  GameCardPlayStylePkey = 'game_card_play_style_pkey'
}

export enum GameCardPlayStyleEnum {
  HostProvidesWords = 'host_provides_words',
  PackWords = 'pack_words',
  PlayersSubmitWords = 'players_submit_words'
}

/** Boolean expression to compare columns of type "game_card_play_style_enum". All fields are combined with logical 'AND'. */
export type GameCardPlayStyleEnumComparisonExp = {
  _eq?: Maybe<GameCardPlayStyleEnum>;
  _in?: Maybe<Array<GameCardPlayStyleEnum>>;
  _is_null?: Maybe<Scalars['Boolean']>;
  _neq?: Maybe<GameCardPlayStyleEnum>;
  _nin?: Maybe<Array<GameCardPlayStyleEnum>>;
};

/** input type for inserting data into table "game_card_play_style" */
export type GameCardPlayStyleInsertInput = {
  value?: Maybe<Scalars['String']>;
};

/** aggregate max on columns */
export type GameCardPlayStyleMaxFields = {
  value?: Maybe<Scalars['String']>;
};

/** aggregate min on columns */
export type GameCardPlayStyleMinFields = {
  value?: Maybe<Scalars['String']>;
};

/** response of any mutation on the table "game_card_play_style" */
export type GameCardPlayStyleMutationResponse = {
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int'];
  /** data from the rows affected by the mutation */
  returning: Array<GameCardPlayStyle>;
};

/** on_conflict condition type for table "game_card_play_style" */
export type GameCardPlayStyleOnConflict = {
  constraint: GameCardPlayStyleConstraint;
  update_columns?: Array<GameCardPlayStyleUpdateColumn>;
  where?: Maybe<GameCardPlayStyleBoolExp>;
};

/** Ordering options when selecting data from "game_card_play_style". */
export type GameCardPlayStyleOrderBy = {
  value?: Maybe<OrderBy>;
};

/** primary key columns input for table: game_card_play_style */
export type GameCardPlayStylePkColumnsInput = {
  value: Scalars['String'];
};

/** select columns of table "game_card_play_style" */
export enum GameCardPlayStyleSelectColumn {
  /** column name */
  Value = 'value'
}

/** input type for updating data in table "game_card_play_style" */
export type GameCardPlayStyleSetInput = {
  value?: Maybe<Scalars['String']>;
};

/** Streaming cursor of the table "game_card_play_style" */
export type GameCardPlayStyleStreamCursorInput = {
  /** Stream column input with initial value */
  initial_value: GameCardPlayStyleStreamCursorValueInput;
  /** cursor ordering */
  ordering?: Maybe<CursorOrdering>;
};

/** Initial value of the column from where the streaming should start */
export type GameCardPlayStyleStreamCursorValueInput = {
  value?: Maybe<Scalars['String']>;
};

/** update columns of table "game_card_play_style" */
export enum GameCardPlayStyleUpdateColumn {
  /** column name */
  Value = 'value'
}

export type GameCardPlayStyleUpdates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: Maybe<GameCardPlayStyleSetInput>;
  /** filter the rows which have to be updated */
  where: GameCardPlayStyleBoolExp;
};

/** columns and relationships of "game_state" */
export type GameState = {
  value: Scalars['String'];
};

/** aggregated selection of "game_state" */
export type GameStateAggregate = {
  aggregate?: Maybe<GameStateAggregateFields>;
  nodes: Array<GameState>;
};

/** aggregate fields of "game_state" */
export type GameStateAggregateFields = {
  count: Scalars['Int'];
  max?: Maybe<GameStateMaxFields>;
  min?: Maybe<GameStateMinFields>;
};


/** aggregate fields of "game_state" */
export type GameStateAggregateFieldsCountArgs = {
  columns?: Maybe<Array<GameStateSelectColumn>>;
  distinct?: Maybe<Scalars['Boolean']>;
};

/** Boolean expression to filter rows from the table "game_state". All fields are combined with a logical 'AND'. */
export type GameStateBoolExp = {
  _and?: Maybe<Array<GameStateBoolExp>>;
  _not?: Maybe<GameStateBoolExp>;
  _or?: Maybe<Array<GameStateBoolExp>>;
  value?: Maybe<StringComparisonExp>;
};

/** unique or primary key constraints on table "game_state" */
export enum GameStateConstraint {
  /** unique or primary key constraint on columns "value" */
  GameStatePkey = 'game_state_pkey'
}

export enum GameStateEnum {
  ActivePlay = 'active_play',
  CardSubmission = 'card_submission',
  Ended = 'ended',
  Lobby = 'lobby',
  TeamAssignment = 'team_assignment'
}

/** Boolean expression to compare columns of type "game_state_enum". All fields are combined with logical 'AND'. */
export type GameStateEnumComparisonExp = {
  _eq?: Maybe<GameStateEnum>;
  _in?: Maybe<Array<GameStateEnum>>;
  _is_null?: Maybe<Scalars['Boolean']>;
  _neq?: Maybe<GameStateEnum>;
  _nin?: Maybe<Array<GameStateEnum>>;
};

/** input type for inserting data into table "game_state" */
export type GameStateInsertInput = {
  value?: Maybe<Scalars['String']>;
};

/** aggregate max on columns */
export type GameStateMaxFields = {
  value?: Maybe<Scalars['String']>;
};

/** aggregate min on columns */
export type GameStateMinFields = {
  value?: Maybe<Scalars['String']>;
};

/** response of any mutation on the table "game_state" */
export type GameStateMutationResponse = {
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int'];
  /** data from the rows affected by the mutation */
  returning: Array<GameState>;
};

/** on_conflict condition type for table "game_state" */
export type GameStateOnConflict = {
  constraint: GameStateConstraint;
  update_columns?: Array<GameStateUpdateColumn>;
  where?: Maybe<GameStateBoolExp>;
};

/** Ordering options when selecting data from "game_state". */
export type GameStateOrderBy = {
  value?: Maybe<OrderBy>;
};

/** primary key columns input for table: game_state */
export type GameStatePkColumnsInput = {
  value: Scalars['String'];
};

/** select columns of table "game_state" */
export enum GameStateSelectColumn {
  /** column name */
  Value = 'value'
}

/** input type for updating data in table "game_state" */
export type GameStateSetInput = {
  value?: Maybe<Scalars['String']>;
};

/** Streaming cursor of the table "game_state" */
export type GameStateStreamCursorInput = {
  /** Stream column input with initial value */
  initial_value: GameStateStreamCursorValueInput;
  /** cursor ordering */
  ordering?: Maybe<CursorOrdering>;
};

/** Initial value of the column from where the streaming should start */
export type GameStateStreamCursorValueInput = {
  value?: Maybe<Scalars['String']>;
};

/** update columns of table "game_state" */
export enum GameStateUpdateColumn {
  /** column name */
  Value = 'value'
}

export type GameStateUpdates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: Maybe<GameStateSetInput>;
  /** filter the rows which have to be updated */
  where: GameStateBoolExp;
};

/** columns and relationships of "games" */
export type Games = {
  allow_card_skips: Scalars['Boolean'];
  card_play_style: GameCardPlayStyleEnum;
  /** An array relationship */
  cards: Array<Cards>;
  /** An aggregate relationship */
  cards_aggregate: CardsAggregate;
  created_at: Scalars['timestamptz'];
  /** An object relationship */
  host?: Maybe<Players>;
  host_id?: Maybe<Scalars['uuid']>;
  id: Scalars['uuid'];
  join_code?: Maybe<Scalars['String']>;
  num_ai_cards: Scalars['Int'];
  num_entries_per_player?: Maybe<Scalars['Int']>;
  /** An array relationship */
  players: Array<Players>;
  /** An aggregate relationship */
  players_aggregate: PlayersAggregate;
  /** An array relationship */
  rounds: Array<Rounds>;
  /** An aggregate relationship */
  rounds_aggregate: RoundsAggregate;
  screen_cards: Scalars['Boolean'];
  seconds_per_turn?: Maybe<Scalars['Int']>;
  starting_letter?: Maybe<Scalars['String']>;
  state: GameStateEnum;
  /** An array relationship */
  turns: Array<Turns>;
  /** An aggregate relationship */
  turns_aggregate: TurnsAggregate;
  updated_at?: Maybe<Scalars['timestamptz']>;
};


/** columns and relationships of "games" */
export type GamesCardsArgs = {
  distinct_on?: Maybe<Array<CardsSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<CardsOrderBy>>;
  where?: Maybe<CardsBoolExp>;
};


/** columns and relationships of "games" */
export type GamesCardsAggregateArgs = {
  distinct_on?: Maybe<Array<CardsSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<CardsOrderBy>>;
  where?: Maybe<CardsBoolExp>;
};


/** columns and relationships of "games" */
export type GamesPlayersArgs = {
  distinct_on?: Maybe<Array<PlayersSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<PlayersOrderBy>>;
  where?: Maybe<PlayersBoolExp>;
};


/** columns and relationships of "games" */
export type GamesPlayersAggregateArgs = {
  distinct_on?: Maybe<Array<PlayersSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<PlayersOrderBy>>;
  where?: Maybe<PlayersBoolExp>;
};


/** columns and relationships of "games" */
export type GamesRoundsArgs = {
  distinct_on?: Maybe<Array<RoundsSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<RoundsOrderBy>>;
  where?: Maybe<RoundsBoolExp>;
};


/** columns and relationships of "games" */
export type GamesRoundsAggregateArgs = {
  distinct_on?: Maybe<Array<RoundsSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<RoundsOrderBy>>;
  where?: Maybe<RoundsBoolExp>;
};


/** columns and relationships of "games" */
export type GamesTurnsArgs = {
  distinct_on?: Maybe<Array<TurnsSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<TurnsOrderBy>>;
  where?: Maybe<TurnsBoolExp>;
};


/** columns and relationships of "games" */
export type GamesTurnsAggregateArgs = {
  distinct_on?: Maybe<Array<TurnsSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<TurnsOrderBy>>;
  where?: Maybe<TurnsBoolExp>;
};

/** aggregated selection of "games" */
export type GamesAggregate = {
  aggregate?: Maybe<GamesAggregateFields>;
  nodes: Array<Games>;
};

/** aggregate fields of "games" */
export type GamesAggregateFields = {
  avg?: Maybe<GamesAvgFields>;
  count: Scalars['Int'];
  max?: Maybe<GamesMaxFields>;
  min?: Maybe<GamesMinFields>;
  stddev?: Maybe<GamesStddevFields>;
  stddev_pop?: Maybe<GamesStddevPopFields>;
  stddev_samp?: Maybe<GamesStddevSampFields>;
  sum?: Maybe<GamesSumFields>;
  var_pop?: Maybe<GamesVarPopFields>;
  var_samp?: Maybe<GamesVarSampFields>;
  variance?: Maybe<GamesVarianceFields>;
};


/** aggregate fields of "games" */
export type GamesAggregateFieldsCountArgs = {
  columns?: Maybe<Array<GamesSelectColumn>>;
  distinct?: Maybe<Scalars['Boolean']>;
};

/** aggregate avg on columns */
export type GamesAvgFields = {
  num_ai_cards?: Maybe<Scalars['Float']>;
  num_entries_per_player?: Maybe<Scalars['Float']>;
  seconds_per_turn?: Maybe<Scalars['Float']>;
};

/** Boolean expression to filter rows from the table "games". All fields are combined with a logical 'AND'. */
export type GamesBoolExp = {
  _and?: Maybe<Array<GamesBoolExp>>;
  _not?: Maybe<GamesBoolExp>;
  _or?: Maybe<Array<GamesBoolExp>>;
  allow_card_skips?: Maybe<BooleanComparisonExp>;
  card_play_style?: Maybe<GameCardPlayStyleEnumComparisonExp>;
  cards?: Maybe<CardsBoolExp>;
  cards_aggregate?: Maybe<CardsAggregateBoolExp>;
  created_at?: Maybe<TimestamptzComparisonExp>;
  host?: Maybe<PlayersBoolExp>;
  host_id?: Maybe<UuidComparisonExp>;
  id?: Maybe<UuidComparisonExp>;
  join_code?: Maybe<StringComparisonExp>;
  num_ai_cards?: Maybe<IntComparisonExp>;
  num_entries_per_player?: Maybe<IntComparisonExp>;
  players?: Maybe<PlayersBoolExp>;
  players_aggregate?: Maybe<PlayersAggregateBoolExp>;
  rounds?: Maybe<RoundsBoolExp>;
  rounds_aggregate?: Maybe<RoundsAggregateBoolExp>;
  screen_cards?: Maybe<BooleanComparisonExp>;
  seconds_per_turn?: Maybe<IntComparisonExp>;
  starting_letter?: Maybe<StringComparisonExp>;
  state?: Maybe<GameStateEnumComparisonExp>;
  turns?: Maybe<TurnsBoolExp>;
  turns_aggregate?: Maybe<TurnsAggregateBoolExp>;
  updated_at?: Maybe<TimestamptzComparisonExp>;
};

/** unique or primary key constraints on table "games" */
export enum GamesConstraint {
  /** unique or primary key constraint on columns "join_code" */
  GamesJoinCodeIdx = 'games_join_code_idx',
  /** unique or primary key constraint on columns "join_code" */
  GamesJoinCodeKey = 'games_join_code_key',
  /** unique or primary key constraint on columns "id" */
  GamesPkey = 'games_pkey'
}

/** input type for incrementing numeric columns in table "games" */
export type GamesIncInput = {
  num_ai_cards?: Maybe<Scalars['Int']>;
  num_entries_per_player?: Maybe<Scalars['Int']>;
  seconds_per_turn?: Maybe<Scalars['Int']>;
};

/** input type for inserting data into table "games" */
export type GamesInsertInput = {
  allow_card_skips?: Maybe<Scalars['Boolean']>;
  card_play_style?: Maybe<GameCardPlayStyleEnum>;
  cards?: Maybe<CardsArrRelInsertInput>;
  created_at?: Maybe<Scalars['timestamptz']>;
  host?: Maybe<PlayersObjRelInsertInput>;
  host_id?: Maybe<Scalars['uuid']>;
  id?: Maybe<Scalars['uuid']>;
  join_code?: Maybe<Scalars['String']>;
  num_ai_cards?: Maybe<Scalars['Int']>;
  num_entries_per_player?: Maybe<Scalars['Int']>;
  players?: Maybe<PlayersArrRelInsertInput>;
  rounds?: Maybe<RoundsArrRelInsertInput>;
  screen_cards?: Maybe<Scalars['Boolean']>;
  seconds_per_turn?: Maybe<Scalars['Int']>;
  starting_letter?: Maybe<Scalars['String']>;
  state?: Maybe<GameStateEnum>;
  turns?: Maybe<TurnsArrRelInsertInput>;
  updated_at?: Maybe<Scalars['timestamptz']>;
};

/** aggregate max on columns */
export type GamesMaxFields = {
  created_at?: Maybe<Scalars['timestamptz']>;
  host_id?: Maybe<Scalars['uuid']>;
  id?: Maybe<Scalars['uuid']>;
  join_code?: Maybe<Scalars['String']>;
  num_ai_cards?: Maybe<Scalars['Int']>;
  num_entries_per_player?: Maybe<Scalars['Int']>;
  seconds_per_turn?: Maybe<Scalars['Int']>;
  starting_letter?: Maybe<Scalars['String']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
};

/** aggregate min on columns */
export type GamesMinFields = {
  created_at?: Maybe<Scalars['timestamptz']>;
  host_id?: Maybe<Scalars['uuid']>;
  id?: Maybe<Scalars['uuid']>;
  join_code?: Maybe<Scalars['String']>;
  num_ai_cards?: Maybe<Scalars['Int']>;
  num_entries_per_player?: Maybe<Scalars['Int']>;
  seconds_per_turn?: Maybe<Scalars['Int']>;
  starting_letter?: Maybe<Scalars['String']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
};

/** response of any mutation on the table "games" */
export type GamesMutationResponse = {
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int'];
  /** data from the rows affected by the mutation */
  returning: Array<Games>;
};

/** input type for inserting object relation for remote table "games" */
export type GamesObjRelInsertInput = {
  data: GamesInsertInput;
  /** upsert condition */
  on_conflict?: Maybe<GamesOnConflict>;
};

/** on_conflict condition type for table "games" */
export type GamesOnConflict = {
  constraint: GamesConstraint;
  update_columns?: Array<GamesUpdateColumn>;
  where?: Maybe<GamesBoolExp>;
};

/** Ordering options when selecting data from "games". */
export type GamesOrderBy = {
  allow_card_skips?: Maybe<OrderBy>;
  card_play_style?: Maybe<OrderBy>;
  cards_aggregate?: Maybe<CardsAggregateOrderBy>;
  created_at?: Maybe<OrderBy>;
  host?: Maybe<PlayersOrderBy>;
  host_id?: Maybe<OrderBy>;
  id?: Maybe<OrderBy>;
  join_code?: Maybe<OrderBy>;
  num_ai_cards?: Maybe<OrderBy>;
  num_entries_per_player?: Maybe<OrderBy>;
  players_aggregate?: Maybe<PlayersAggregateOrderBy>;
  rounds_aggregate?: Maybe<RoundsAggregateOrderBy>;
  screen_cards?: Maybe<OrderBy>;
  seconds_per_turn?: Maybe<OrderBy>;
  starting_letter?: Maybe<OrderBy>;
  state?: Maybe<OrderBy>;
  turns_aggregate?: Maybe<TurnsAggregateOrderBy>;
  updated_at?: Maybe<OrderBy>;
};

/** primary key columns input for table: games */
export type GamesPkColumnsInput = {
  id: Scalars['uuid'];
};

/** select columns of table "games" */
export enum GamesSelectColumn {
  /** column name */
  AllowCardSkips = 'allow_card_skips',
  /** column name */
  CardPlayStyle = 'card_play_style',
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  HostId = 'host_id',
  /** column name */
  Id = 'id',
  /** column name */
  JoinCode = 'join_code',
  /** column name */
  NumAiCards = 'num_ai_cards',
  /** column name */
  NumEntriesPerPlayer = 'num_entries_per_player',
  /** column name */
  ScreenCards = 'screen_cards',
  /** column name */
  SecondsPerTurn = 'seconds_per_turn',
  /** column name */
  StartingLetter = 'starting_letter',
  /** column name */
  State = 'state',
  /** column name */
  UpdatedAt = 'updated_at'
}

/** input type for updating data in table "games" */
export type GamesSetInput = {
  allow_card_skips?: Maybe<Scalars['Boolean']>;
  card_play_style?: Maybe<GameCardPlayStyleEnum>;
  created_at?: Maybe<Scalars['timestamptz']>;
  host_id?: Maybe<Scalars['uuid']>;
  id?: Maybe<Scalars['uuid']>;
  join_code?: Maybe<Scalars['String']>;
  num_ai_cards?: Maybe<Scalars['Int']>;
  num_entries_per_player?: Maybe<Scalars['Int']>;
  screen_cards?: Maybe<Scalars['Boolean']>;
  seconds_per_turn?: Maybe<Scalars['Int']>;
  starting_letter?: Maybe<Scalars['String']>;
  state?: Maybe<GameStateEnum>;
  updated_at?: Maybe<Scalars['timestamptz']>;
};

/** aggregate stddev on columns */
export type GamesStddevFields = {
  num_ai_cards?: Maybe<Scalars['Float']>;
  num_entries_per_player?: Maybe<Scalars['Float']>;
  seconds_per_turn?: Maybe<Scalars['Float']>;
};

/** aggregate stddev_pop on columns */
export type GamesStddevPopFields = {
  num_ai_cards?: Maybe<Scalars['Float']>;
  num_entries_per_player?: Maybe<Scalars['Float']>;
  seconds_per_turn?: Maybe<Scalars['Float']>;
};

/** aggregate stddev_samp on columns */
export type GamesStddevSampFields = {
  num_ai_cards?: Maybe<Scalars['Float']>;
  num_entries_per_player?: Maybe<Scalars['Float']>;
  seconds_per_turn?: Maybe<Scalars['Float']>;
};

/** Streaming cursor of the table "games" */
export type GamesStreamCursorInput = {
  /** Stream column input with initial value */
  initial_value: GamesStreamCursorValueInput;
  /** cursor ordering */
  ordering?: Maybe<CursorOrdering>;
};

/** Initial value of the column from where the streaming should start */
export type GamesStreamCursorValueInput = {
  allow_card_skips?: Maybe<Scalars['Boolean']>;
  card_play_style?: Maybe<GameCardPlayStyleEnum>;
  created_at?: Maybe<Scalars['timestamptz']>;
  host_id?: Maybe<Scalars['uuid']>;
  id?: Maybe<Scalars['uuid']>;
  join_code?: Maybe<Scalars['String']>;
  num_ai_cards?: Maybe<Scalars['Int']>;
  num_entries_per_player?: Maybe<Scalars['Int']>;
  screen_cards?: Maybe<Scalars['Boolean']>;
  seconds_per_turn?: Maybe<Scalars['Int']>;
  starting_letter?: Maybe<Scalars['String']>;
  state?: Maybe<GameStateEnum>;
  updated_at?: Maybe<Scalars['timestamptz']>;
};

/** aggregate sum on columns */
export type GamesSumFields = {
  num_ai_cards?: Maybe<Scalars['Int']>;
  num_entries_per_player?: Maybe<Scalars['Int']>;
  seconds_per_turn?: Maybe<Scalars['Int']>;
};

/** update columns of table "games" */
export enum GamesUpdateColumn {
  /** column name */
  AllowCardSkips = 'allow_card_skips',
  /** column name */
  CardPlayStyle = 'card_play_style',
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  HostId = 'host_id',
  /** column name */
  Id = 'id',
  /** column name */
  JoinCode = 'join_code',
  /** column name */
  NumAiCards = 'num_ai_cards',
  /** column name */
  NumEntriesPerPlayer = 'num_entries_per_player',
  /** column name */
  ScreenCards = 'screen_cards',
  /** column name */
  SecondsPerTurn = 'seconds_per_turn',
  /** column name */
  StartingLetter = 'starting_letter',
  /** column name */
  State = 'state',
  /** column name */
  UpdatedAt = 'updated_at'
}

export type GamesUpdates = {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: Maybe<GamesIncInput>;
  /** sets the columns of the filtered rows to the given values */
  _set?: Maybe<GamesSetInput>;
  /** filter the rows which have to be updated */
  where: GamesBoolExp;
};

/** aggregate var_pop on columns */
export type GamesVarPopFields = {
  num_ai_cards?: Maybe<Scalars['Float']>;
  num_entries_per_player?: Maybe<Scalars['Float']>;
  seconds_per_turn?: Maybe<Scalars['Float']>;
};

/** aggregate var_samp on columns */
export type GamesVarSampFields = {
  num_ai_cards?: Maybe<Scalars['Float']>;
  num_entries_per_player?: Maybe<Scalars['Float']>;
  seconds_per_turn?: Maybe<Scalars['Float']>;
};

/** aggregate variance on columns */
export type GamesVarianceFields = {
  num_ai_cards?: Maybe<Scalars['Float']>;
  num_entries_per_player?: Maybe<Scalars['Float']>;
  seconds_per_turn?: Maybe<Scalars['Float']>;
};

export type JoinGameOutput = {
  id: Scalars['String'];
  jwt_token: Scalars['String'];
};


export type JsonbCastExp = {
  String?: Maybe<StringComparisonExp>;
};

/** Boolean expression to compare columns of type "jsonb". All fields are combined with logical 'AND'. */
export type JsonbComparisonExp = {
  _cast?: Maybe<JsonbCastExp>;
  /** is the column contained in the given json value */
  _contained_in?: Maybe<Scalars['jsonb']>;
  /** does the column contain the given json value at the top level */
  _contains?: Maybe<Scalars['jsonb']>;
  _eq?: Maybe<Scalars['jsonb']>;
  _gt?: Maybe<Scalars['jsonb']>;
  _gte?: Maybe<Scalars['jsonb']>;
  /** does the string exist as a top-level key in the column */
  _has_key?: Maybe<Scalars['String']>;
  /** do all of these strings exist as top-level keys in the column */
  _has_keys_all?: Maybe<Array<Scalars['String']>>;
  /** do any of these strings exist as top-level keys in the column */
  _has_keys_any?: Maybe<Array<Scalars['String']>>;
  _in?: Maybe<Array<Scalars['jsonb']>>;
  _is_null?: Maybe<Scalars['Boolean']>;
  /** does the jsonpath return any item for the specified JSON value */
  _jsonb_path_exists?: Maybe<Scalars['String']>;
  /** does the jsonpath predicate check return true for the specified JSON value */
  _jsonb_path_match?: Maybe<Scalars['String']>;
  _lt?: Maybe<Scalars['jsonb']>;
  _lte?: Maybe<Scalars['jsonb']>;
  _neq?: Maybe<Scalars['jsonb']>;
  _nin?: Maybe<Array<Scalars['jsonb']>>;
};

/** mutation root */
export type MutationRoot = {
  addAiCards?: Maybe<AddAiCardsOutput>;
  /** delete data from the table: "ai_card_ratings" */
  delete_ai_card_ratings?: Maybe<AiCardRatingsMutationResponse>;
  /** delete single row from the table: "ai_card_ratings" */
  delete_ai_card_ratings_by_pk?: Maybe<AiCardRatings>;
  /** delete data from the table: "cards" */
  delete_cards?: Maybe<CardsMutationResponse>;
  /** delete single row from the table: "cards" */
  delete_cards_by_pk?: Maybe<Cards>;
  /** delete data from the table: "game_card_play_style" */
  delete_game_card_play_style?: Maybe<GameCardPlayStyleMutationResponse>;
  /** delete single row from the table: "game_card_play_style" */
  delete_game_card_play_style_by_pk?: Maybe<GameCardPlayStyle>;
  /** delete data from the table: "game_state" */
  delete_game_state?: Maybe<GameStateMutationResponse>;
  /** delete single row from the table: "game_state" */
  delete_game_state_by_pk?: Maybe<GameState>;
  /** delete data from the table: "games" */
  delete_games?: Maybe<GamesMutationResponse>;
  /** delete single row from the table: "games" */
  delete_games_by_pk?: Maybe<Games>;
  /** delete data from the table: "player_phrases" */
  delete_player_phrases?: Maybe<PlayerPhrasesMutationResponse>;
  /** delete single row from the table: "player_phrases" */
  delete_player_phrases_by_pk?: Maybe<PlayerPhrases>;
  /** delete data from the table: "players" */
  delete_players?: Maybe<PlayersMutationResponse>;
  /** delete single row from the table: "players" */
  delete_players_by_pk?: Maybe<Players>;
  /** delete data from the table: "rounds" */
  delete_rounds?: Maybe<RoundsMutationResponse>;
  /** delete single row from the table: "rounds" */
  delete_rounds_by_pk?: Maybe<Rounds>;
  /** delete data from the table: "turn_scorings" */
  delete_turn_scorings?: Maybe<TurnScoringsMutationResponse>;
  /** delete single row from the table: "turn_scorings" */
  delete_turn_scorings_by_pk?: Maybe<TurnScorings>;
  /** delete data from the table: "turns" */
  delete_turns?: Maybe<TurnsMutationResponse>;
  /** delete single row from the table: "turns" */
  delete_turns_by_pk?: Maybe<Turns>;
  /** insert data into the table: "ai_card_ratings" */
  insert_ai_card_ratings?: Maybe<AiCardRatingsMutationResponse>;
  /** insert a single row into the table: "ai_card_ratings" */
  insert_ai_card_ratings_one?: Maybe<AiCardRatings>;
  /** insert data into the table: "cards" */
  insert_cards?: Maybe<CardsMutationResponse>;
  /** insert a single row into the table: "cards" */
  insert_cards_one?: Maybe<Cards>;
  /** insert data into the table: "game_card_play_style" */
  insert_game_card_play_style?: Maybe<GameCardPlayStyleMutationResponse>;
  /** insert a single row into the table: "game_card_play_style" */
  insert_game_card_play_style_one?: Maybe<GameCardPlayStyle>;
  /** insert data into the table: "game_state" */
  insert_game_state?: Maybe<GameStateMutationResponse>;
  /** insert a single row into the table: "game_state" */
  insert_game_state_one?: Maybe<GameState>;
  /** insert data into the table: "games" */
  insert_games?: Maybe<GamesMutationResponse>;
  /** insert a single row into the table: "games" */
  insert_games_one?: Maybe<Games>;
  /** insert data into the table: "player_phrases" */
  insert_player_phrases?: Maybe<PlayerPhrasesMutationResponse>;
  /** insert a single row into the table: "player_phrases" */
  insert_player_phrases_one?: Maybe<PlayerPhrases>;
  /** insert data into the table: "players" */
  insert_players?: Maybe<PlayersMutationResponse>;
  /** insert a single row into the table: "players" */
  insert_players_one?: Maybe<Players>;
  /** insert data into the table: "rounds" */
  insert_rounds?: Maybe<RoundsMutationResponse>;
  /** insert a single row into the table: "rounds" */
  insert_rounds_one?: Maybe<Rounds>;
  /** insert data into the table: "turn_scorings" */
  insert_turn_scorings?: Maybe<TurnScoringsMutationResponse>;
  /** insert a single row into the table: "turn_scorings" */
  insert_turn_scorings_one?: Maybe<TurnScorings>;
  /** insert data into the table: "turns" */
  insert_turns?: Maybe<TurnsMutationResponse>;
  /** insert a single row into the table: "turns" */
  insert_turns_one?: Maybe<Turns>;
  joinGame?: Maybe<JoinGameOutput>;
  newGame?: Maybe<NewGameOutput>;
  /** update data of the table: "ai_card_ratings" */
  update_ai_card_ratings?: Maybe<AiCardRatingsMutationResponse>;
  /** update single row of the table: "ai_card_ratings" */
  update_ai_card_ratings_by_pk?: Maybe<AiCardRatings>;
  /** update multiples rows of table: "ai_card_ratings" */
  update_ai_card_ratings_many?: Maybe<Array<Maybe<AiCardRatingsMutationResponse>>>;
  /** update data of the table: "cards" */
  update_cards?: Maybe<CardsMutationResponse>;
  /** update single row of the table: "cards" */
  update_cards_by_pk?: Maybe<Cards>;
  /** update multiples rows of table: "cards" */
  update_cards_many?: Maybe<Array<Maybe<CardsMutationResponse>>>;
  /** update data of the table: "game_card_play_style" */
  update_game_card_play_style?: Maybe<GameCardPlayStyleMutationResponse>;
  /** update single row of the table: "game_card_play_style" */
  update_game_card_play_style_by_pk?: Maybe<GameCardPlayStyle>;
  /** update multiples rows of table: "game_card_play_style" */
  update_game_card_play_style_many?: Maybe<Array<Maybe<GameCardPlayStyleMutationResponse>>>;
  /** update data of the table: "game_state" */
  update_game_state?: Maybe<GameStateMutationResponse>;
  /** update single row of the table: "game_state" */
  update_game_state_by_pk?: Maybe<GameState>;
  /** update multiples rows of table: "game_state" */
  update_game_state_many?: Maybe<Array<Maybe<GameStateMutationResponse>>>;
  /** update data of the table: "games" */
  update_games?: Maybe<GamesMutationResponse>;
  /** update single row of the table: "games" */
  update_games_by_pk?: Maybe<Games>;
  /** update multiples rows of table: "games" */
  update_games_many?: Maybe<Array<Maybe<GamesMutationResponse>>>;
  /** update data of the table: "player_phrases" */
  update_player_phrases?: Maybe<PlayerPhrasesMutationResponse>;
  /** update single row of the table: "player_phrases" */
  update_player_phrases_by_pk?: Maybe<PlayerPhrases>;
  /** update multiples rows of table: "player_phrases" */
  update_player_phrases_many?: Maybe<Array<Maybe<PlayerPhrasesMutationResponse>>>;
  /** update data of the table: "players" */
  update_players?: Maybe<PlayersMutationResponse>;
  /** update single row of the table: "players" */
  update_players_by_pk?: Maybe<Players>;
  /** update multiples rows of table: "players" */
  update_players_many?: Maybe<Array<Maybe<PlayersMutationResponse>>>;
  /** update data of the table: "rounds" */
  update_rounds?: Maybe<RoundsMutationResponse>;
  /** update single row of the table: "rounds" */
  update_rounds_by_pk?: Maybe<Rounds>;
  /** update multiples rows of table: "rounds" */
  update_rounds_many?: Maybe<Array<Maybe<RoundsMutationResponse>>>;
  /** update data of the table: "turn_scorings" */
  update_turn_scorings?: Maybe<TurnScoringsMutationResponse>;
  /** update single row of the table: "turn_scorings" */
  update_turn_scorings_by_pk?: Maybe<TurnScorings>;
  /** update multiples rows of table: "turn_scorings" */
  update_turn_scorings_many?: Maybe<Array<Maybe<TurnScoringsMutationResponse>>>;
  /** update data of the table: "turns" */
  update_turns?: Maybe<TurnsMutationResponse>;
  /** update single row of the table: "turns" */
  update_turns_by_pk?: Maybe<Turns>;
  /** update multiples rows of table: "turns" */
  update_turns_many?: Maybe<Array<Maybe<TurnsMutationResponse>>>;
};


/** mutation root */
export type MutationRootAddAiCardsArgs = {
  gameId: Scalars['String'];
};


/** mutation root */
export type MutationRootDeleteAiCardRatingsArgs = {
  where: AiCardRatingsBoolExp;
};


/** mutation root */
export type MutationRootDeleteAiCardRatingsByPkArgs = {
  id: Scalars['uuid'];
};


/** mutation root */
export type MutationRootDeleteCardsArgs = {
  where: CardsBoolExp;
};


/** mutation root */
export type MutationRootDeleteCardsByPkArgs = {
  id: Scalars['uuid'];
};


/** mutation root */
export type MutationRootDeleteGameCardPlayStyleArgs = {
  where: GameCardPlayStyleBoolExp;
};


/** mutation root */
export type MutationRootDeleteGameCardPlayStyleByPkArgs = {
  value: Scalars['String'];
};


/** mutation root */
export type MutationRootDeleteGameStateArgs = {
  where: GameStateBoolExp;
};


/** mutation root */
export type MutationRootDeleteGameStateByPkArgs = {
  value: Scalars['String'];
};


/** mutation root */
export type MutationRootDeleteGamesArgs = {
  where: GamesBoolExp;
};


/** mutation root */
export type MutationRootDeleteGamesByPkArgs = {
  id: Scalars['uuid'];
};


/** mutation root */
export type MutationRootDeletePlayerPhrasesArgs = {
  where: PlayerPhrasesBoolExp;
};


/** mutation root */
export type MutationRootDeletePlayerPhrasesByPkArgs = {
  id: Scalars['uuid'];
};


/** mutation root */
export type MutationRootDeletePlayersArgs = {
  where: PlayersBoolExp;
};


/** mutation root */
export type MutationRootDeletePlayersByPkArgs = {
  id: Scalars['uuid'];
};


/** mutation root */
export type MutationRootDeleteRoundsArgs = {
  where: RoundsBoolExp;
};


/** mutation root */
export type MutationRootDeleteRoundsByPkArgs = {
  id: Scalars['uuid'];
};


/** mutation root */
export type MutationRootDeleteTurnScoringsArgs = {
  where: TurnScoringsBoolExp;
};


/** mutation root */
export type MutationRootDeleteTurnScoringsByPkArgs = {
  id: Scalars['uuid'];
};


/** mutation root */
export type MutationRootDeleteTurnsArgs = {
  where: TurnsBoolExp;
};


/** mutation root */
export type MutationRootDeleteTurnsByPkArgs = {
  id: Scalars['uuid'];
};


/** mutation root */
export type MutationRootInsertAiCardRatingsArgs = {
  objects: Array<AiCardRatingsInsertInput>;
  on_conflict?: Maybe<AiCardRatingsOnConflict>;
};


/** mutation root */
export type MutationRootInsertAiCardRatingsOneArgs = {
  object: AiCardRatingsInsertInput;
  on_conflict?: Maybe<AiCardRatingsOnConflict>;
};


/** mutation root */
export type MutationRootInsertCardsArgs = {
  objects: Array<CardsInsertInput>;
  on_conflict?: Maybe<CardsOnConflict>;
};


/** mutation root */
export type MutationRootInsertCardsOneArgs = {
  object: CardsInsertInput;
  on_conflict?: Maybe<CardsOnConflict>;
};


/** mutation root */
export type MutationRootInsertGameCardPlayStyleArgs = {
  objects: Array<GameCardPlayStyleInsertInput>;
  on_conflict?: Maybe<GameCardPlayStyleOnConflict>;
};


/** mutation root */
export type MutationRootInsertGameCardPlayStyleOneArgs = {
  object: GameCardPlayStyleInsertInput;
  on_conflict?: Maybe<GameCardPlayStyleOnConflict>;
};


/** mutation root */
export type MutationRootInsertGameStateArgs = {
  objects: Array<GameStateInsertInput>;
  on_conflict?: Maybe<GameStateOnConflict>;
};


/** mutation root */
export type MutationRootInsertGameStateOneArgs = {
  object: GameStateInsertInput;
  on_conflict?: Maybe<GameStateOnConflict>;
};


/** mutation root */
export type MutationRootInsertGamesArgs = {
  objects: Array<GamesInsertInput>;
  on_conflict?: Maybe<GamesOnConflict>;
};


/** mutation root */
export type MutationRootInsertGamesOneArgs = {
  object: GamesInsertInput;
  on_conflict?: Maybe<GamesOnConflict>;
};


/** mutation root */
export type MutationRootInsertPlayerPhrasesArgs = {
  objects: Array<PlayerPhrasesInsertInput>;
  on_conflict?: Maybe<PlayerPhrasesOnConflict>;
};


/** mutation root */
export type MutationRootInsertPlayerPhrasesOneArgs = {
  object: PlayerPhrasesInsertInput;
  on_conflict?: Maybe<PlayerPhrasesOnConflict>;
};


/** mutation root */
export type MutationRootInsertPlayersArgs = {
  objects: Array<PlayersInsertInput>;
  on_conflict?: Maybe<PlayersOnConflict>;
};


/** mutation root */
export type MutationRootInsertPlayersOneArgs = {
  object: PlayersInsertInput;
  on_conflict?: Maybe<PlayersOnConflict>;
};


/** mutation root */
export type MutationRootInsertRoundsArgs = {
  objects: Array<RoundsInsertInput>;
  on_conflict?: Maybe<RoundsOnConflict>;
};


/** mutation root */
export type MutationRootInsertRoundsOneArgs = {
  object: RoundsInsertInput;
  on_conflict?: Maybe<RoundsOnConflict>;
};


/** mutation root */
export type MutationRootInsertTurnScoringsArgs = {
  objects: Array<TurnScoringsInsertInput>;
  on_conflict?: Maybe<TurnScoringsOnConflict>;
};


/** mutation root */
export type MutationRootInsertTurnScoringsOneArgs = {
  object: TurnScoringsInsertInput;
  on_conflict?: Maybe<TurnScoringsOnConflict>;
};


/** mutation root */
export type MutationRootInsertTurnsArgs = {
  objects: Array<TurnsInsertInput>;
  on_conflict?: Maybe<TurnsOnConflict>;
};


/** mutation root */
export type MutationRootInsertTurnsOneArgs = {
  object: TurnsInsertInput;
  on_conflict?: Maybe<TurnsOnConflict>;
};


/** mutation root */
export type MutationRootJoinGameArgs = {
  clientUuid: Scalars['String'];
  gameId: Scalars['String'];
};


/** mutation root */
export type MutationRootUpdateAiCardRatingsArgs = {
  _inc?: Maybe<AiCardRatingsIncInput>;
  _set?: Maybe<AiCardRatingsSetInput>;
  where: AiCardRatingsBoolExp;
};


/** mutation root */
export type MutationRootUpdateAiCardRatingsByPkArgs = {
  _inc?: Maybe<AiCardRatingsIncInput>;
  _set?: Maybe<AiCardRatingsSetInput>;
  pk_columns: AiCardRatingsPkColumnsInput;
};


/** mutation root */
export type MutationRootUpdateAiCardRatingsManyArgs = {
  updates: Array<AiCardRatingsUpdates>;
};


/** mutation root */
export type MutationRootUpdateCardsArgs = {
  _set?: Maybe<CardsSetInput>;
  where: CardsBoolExp;
};


/** mutation root */
export type MutationRootUpdateCardsByPkArgs = {
  _set?: Maybe<CardsSetInput>;
  pk_columns: CardsPkColumnsInput;
};


/** mutation root */
export type MutationRootUpdateCardsManyArgs = {
  updates: Array<CardsUpdates>;
};


/** mutation root */
export type MutationRootUpdateGameCardPlayStyleArgs = {
  _set?: Maybe<GameCardPlayStyleSetInput>;
  where: GameCardPlayStyleBoolExp;
};


/** mutation root */
export type MutationRootUpdateGameCardPlayStyleByPkArgs = {
  _set?: Maybe<GameCardPlayStyleSetInput>;
  pk_columns: GameCardPlayStylePkColumnsInput;
};


/** mutation root */
export type MutationRootUpdateGameCardPlayStyleManyArgs = {
  updates: Array<GameCardPlayStyleUpdates>;
};


/** mutation root */
export type MutationRootUpdateGameStateArgs = {
  _set?: Maybe<GameStateSetInput>;
  where: GameStateBoolExp;
};


/** mutation root */
export type MutationRootUpdateGameStateByPkArgs = {
  _set?: Maybe<GameStateSetInput>;
  pk_columns: GameStatePkColumnsInput;
};


/** mutation root */
export type MutationRootUpdateGameStateManyArgs = {
  updates: Array<GameStateUpdates>;
};


/** mutation root */
export type MutationRootUpdateGamesArgs = {
  _inc?: Maybe<GamesIncInput>;
  _set?: Maybe<GamesSetInput>;
  where: GamesBoolExp;
};


/** mutation root */
export type MutationRootUpdateGamesByPkArgs = {
  _inc?: Maybe<GamesIncInput>;
  _set?: Maybe<GamesSetInput>;
  pk_columns: GamesPkColumnsInput;
};


/** mutation root */
export type MutationRootUpdateGamesManyArgs = {
  updates: Array<GamesUpdates>;
};


/** mutation root */
export type MutationRootUpdatePlayerPhrasesArgs = {
  _inc?: Maybe<PlayerPhrasesIncInput>;
  _set?: Maybe<PlayerPhrasesSetInput>;
  where: PlayerPhrasesBoolExp;
};


/** mutation root */
export type MutationRootUpdatePlayerPhrasesByPkArgs = {
  _inc?: Maybe<PlayerPhrasesIncInput>;
  _set?: Maybe<PlayerPhrasesSetInput>;
  pk_columns: PlayerPhrasesPkColumnsInput;
};


/** mutation root */
export type MutationRootUpdatePlayerPhrasesManyArgs = {
  updates: Array<PlayerPhrasesUpdates>;
};


/** mutation root */
export type MutationRootUpdatePlayersArgs = {
  _inc?: Maybe<PlayersIncInput>;
  _set?: Maybe<PlayersSetInput>;
  where: PlayersBoolExp;
};


/** mutation root */
export type MutationRootUpdatePlayersByPkArgs = {
  _inc?: Maybe<PlayersIncInput>;
  _set?: Maybe<PlayersSetInput>;
  pk_columns: PlayersPkColumnsInput;
};


/** mutation root */
export type MutationRootUpdatePlayersManyArgs = {
  updates: Array<PlayersUpdates>;
};


/** mutation root */
export type MutationRootUpdateRoundsArgs = {
  _inc?: Maybe<RoundsIncInput>;
  _set?: Maybe<RoundsSetInput>;
  where: RoundsBoolExp;
};


/** mutation root */
export type MutationRootUpdateRoundsByPkArgs = {
  _inc?: Maybe<RoundsIncInput>;
  _set?: Maybe<RoundsSetInput>;
  pk_columns: RoundsPkColumnsInput;
};


/** mutation root */
export type MutationRootUpdateRoundsManyArgs = {
  updates: Array<RoundsUpdates>;
};


/** mutation root */
export type MutationRootUpdateTurnScoringsArgs = {
  _inc?: Maybe<TurnScoringsIncInput>;
  _set?: Maybe<TurnScoringsSetInput>;
  where: TurnScoringsBoolExp;
};


/** mutation root */
export type MutationRootUpdateTurnScoringsByPkArgs = {
  _inc?: Maybe<TurnScoringsIncInput>;
  _set?: Maybe<TurnScoringsSetInput>;
  pk_columns: TurnScoringsPkColumnsInput;
};


/** mutation root */
export type MutationRootUpdateTurnScoringsManyArgs = {
  updates: Array<TurnScoringsUpdates>;
};


/** mutation root */
export type MutationRootUpdateTurnsArgs = {
  _append?: Maybe<TurnsAppendInput>;
  _delete_at_path?: Maybe<TurnsDeleteAtPathInput>;
  _delete_elem?: Maybe<TurnsDeleteElemInput>;
  _delete_key?: Maybe<TurnsDeleteKeyInput>;
  _inc?: Maybe<TurnsIncInput>;
  _prepend?: Maybe<TurnsPrependInput>;
  _set?: Maybe<TurnsSetInput>;
  where: TurnsBoolExp;
};


/** mutation root */
export type MutationRootUpdateTurnsByPkArgs = {
  _append?: Maybe<TurnsAppendInput>;
  _delete_at_path?: Maybe<TurnsDeleteAtPathInput>;
  _delete_elem?: Maybe<TurnsDeleteElemInput>;
  _delete_key?: Maybe<TurnsDeleteKeyInput>;
  _inc?: Maybe<TurnsIncInput>;
  _prepend?: Maybe<TurnsPrependInput>;
  _set?: Maybe<TurnsSetInput>;
  pk_columns: TurnsPkColumnsInput;
};


/** mutation root */
export type MutationRootUpdateTurnsManyArgs = {
  updates: Array<TurnsUpdates>;
};

export type NewGameOutput = {
  join_code: Scalars['String'];
};

/** column ordering options */
export enum OrderBy {
  /** in ascending order, nulls last */
  Asc = 'asc',
  /** in ascending order, nulls first */
  AscNullsFirst = 'asc_nulls_first',
  /** in ascending order, nulls last */
  AscNullsLast = 'asc_nulls_last',
  /** in descending order, nulls first */
  Desc = 'desc',
  /** in descending order, nulls first */
  DescNullsFirst = 'desc_nulls_first',
  /** in descending order, nulls last */
  DescNullsLast = 'desc_nulls_last'
}

/** columns and relationships of "player_phrases" */
export type PlayerPhrases = {
  /** An object relationship */
  card?: Maybe<Cards>;
  card_id?: Maybe<Scalars['uuid']>;
  created_at: Scalars['timestamptz'];
  id: Scalars['uuid'];
  stars?: Maybe<Scalars['smallint']>;
  updated_at: Scalars['timestamptz'];
  word: Scalars['String'];
};

/** aggregated selection of "player_phrases" */
export type PlayerPhrasesAggregate = {
  aggregate?: Maybe<PlayerPhrasesAggregateFields>;
  nodes: Array<PlayerPhrases>;
};

/** aggregate fields of "player_phrases" */
export type PlayerPhrasesAggregateFields = {
  avg?: Maybe<PlayerPhrasesAvgFields>;
  count: Scalars['Int'];
  max?: Maybe<PlayerPhrasesMaxFields>;
  min?: Maybe<PlayerPhrasesMinFields>;
  stddev?: Maybe<PlayerPhrasesStddevFields>;
  stddev_pop?: Maybe<PlayerPhrasesStddevPopFields>;
  stddev_samp?: Maybe<PlayerPhrasesStddevSampFields>;
  sum?: Maybe<PlayerPhrasesSumFields>;
  var_pop?: Maybe<PlayerPhrasesVarPopFields>;
  var_samp?: Maybe<PlayerPhrasesVarSampFields>;
  variance?: Maybe<PlayerPhrasesVarianceFields>;
};


/** aggregate fields of "player_phrases" */
export type PlayerPhrasesAggregateFieldsCountArgs = {
  columns?: Maybe<Array<PlayerPhrasesSelectColumn>>;
  distinct?: Maybe<Scalars['Boolean']>;
};

/** aggregate avg on columns */
export type PlayerPhrasesAvgFields = {
  stars?: Maybe<Scalars['Float']>;
};

/** Boolean expression to filter rows from the table "player_phrases". All fields are combined with a logical 'AND'. */
export type PlayerPhrasesBoolExp = {
  _and?: Maybe<Array<PlayerPhrasesBoolExp>>;
  _not?: Maybe<PlayerPhrasesBoolExp>;
  _or?: Maybe<Array<PlayerPhrasesBoolExp>>;
  card?: Maybe<CardsBoolExp>;
  card_id?: Maybe<UuidComparisonExp>;
  created_at?: Maybe<TimestamptzComparisonExp>;
  id?: Maybe<UuidComparisonExp>;
  stars?: Maybe<SmallintComparisonExp>;
  updated_at?: Maybe<TimestamptzComparisonExp>;
  word?: Maybe<StringComparisonExp>;
};

/** unique or primary key constraints on table "player_phrases" */
export enum PlayerPhrasesConstraint {
  /** unique or primary key constraint on columns "card_id" */
  PlayerPhrasesCardIdKey = 'player_phrases_card_id_key',
  /** unique or primary key constraint on columns "id" */
  PlayerPhrasesPkey = 'player_phrases_pkey'
}

/** input type for incrementing numeric columns in table "player_phrases" */
export type PlayerPhrasesIncInput = {
  stars?: Maybe<Scalars['smallint']>;
};

/** input type for inserting data into table "player_phrases" */
export type PlayerPhrasesInsertInput = {
  card?: Maybe<CardsObjRelInsertInput>;
  card_id?: Maybe<Scalars['uuid']>;
  created_at?: Maybe<Scalars['timestamptz']>;
  id?: Maybe<Scalars['uuid']>;
  stars?: Maybe<Scalars['smallint']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  word?: Maybe<Scalars['String']>;
};

/** aggregate max on columns */
export type PlayerPhrasesMaxFields = {
  card_id?: Maybe<Scalars['uuid']>;
  created_at?: Maybe<Scalars['timestamptz']>;
  id?: Maybe<Scalars['uuid']>;
  stars?: Maybe<Scalars['smallint']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  word?: Maybe<Scalars['String']>;
};

/** aggregate min on columns */
export type PlayerPhrasesMinFields = {
  card_id?: Maybe<Scalars['uuid']>;
  created_at?: Maybe<Scalars['timestamptz']>;
  id?: Maybe<Scalars['uuid']>;
  stars?: Maybe<Scalars['smallint']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  word?: Maybe<Scalars['String']>;
};

/** response of any mutation on the table "player_phrases" */
export type PlayerPhrasesMutationResponse = {
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int'];
  /** data from the rows affected by the mutation */
  returning: Array<PlayerPhrases>;
};

/** on_conflict condition type for table "player_phrases" */
export type PlayerPhrasesOnConflict = {
  constraint: PlayerPhrasesConstraint;
  update_columns?: Array<PlayerPhrasesUpdateColumn>;
  where?: Maybe<PlayerPhrasesBoolExp>;
};

/** Ordering options when selecting data from "player_phrases". */
export type PlayerPhrasesOrderBy = {
  card?: Maybe<CardsOrderBy>;
  card_id?: Maybe<OrderBy>;
  created_at?: Maybe<OrderBy>;
  id?: Maybe<OrderBy>;
  stars?: Maybe<OrderBy>;
  updated_at?: Maybe<OrderBy>;
  word?: Maybe<OrderBy>;
};

/** primary key columns input for table: player_phrases */
export type PlayerPhrasesPkColumnsInput = {
  id: Scalars['uuid'];
};

/** select columns of table "player_phrases" */
export enum PlayerPhrasesSelectColumn {
  /** column name */
  CardId = 'card_id',
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  Id = 'id',
  /** column name */
  Stars = 'stars',
  /** column name */
  UpdatedAt = 'updated_at',
  /** column name */
  Word = 'word'
}

/** input type for updating data in table "player_phrases" */
export type PlayerPhrasesSetInput = {
  card_id?: Maybe<Scalars['uuid']>;
  created_at?: Maybe<Scalars['timestamptz']>;
  id?: Maybe<Scalars['uuid']>;
  stars?: Maybe<Scalars['smallint']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  word?: Maybe<Scalars['String']>;
};

/** aggregate stddev on columns */
export type PlayerPhrasesStddevFields = {
  stars?: Maybe<Scalars['Float']>;
};

/** aggregate stddev_pop on columns */
export type PlayerPhrasesStddevPopFields = {
  stars?: Maybe<Scalars['Float']>;
};

/** aggregate stddev_samp on columns */
export type PlayerPhrasesStddevSampFields = {
  stars?: Maybe<Scalars['Float']>;
};

/** Streaming cursor of the table "player_phrases" */
export type PlayerPhrasesStreamCursorInput = {
  /** Stream column input with initial value */
  initial_value: PlayerPhrasesStreamCursorValueInput;
  /** cursor ordering */
  ordering?: Maybe<CursorOrdering>;
};

/** Initial value of the column from where the streaming should start */
export type PlayerPhrasesStreamCursorValueInput = {
  card_id?: Maybe<Scalars['uuid']>;
  created_at?: Maybe<Scalars['timestamptz']>;
  id?: Maybe<Scalars['uuid']>;
  stars?: Maybe<Scalars['smallint']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  word?: Maybe<Scalars['String']>;
};

/** aggregate sum on columns */
export type PlayerPhrasesSumFields = {
  stars?: Maybe<Scalars['smallint']>;
};

/** update columns of table "player_phrases" */
export enum PlayerPhrasesUpdateColumn {
  /** column name */
  CardId = 'card_id',
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  Id = 'id',
  /** column name */
  Stars = 'stars',
  /** column name */
  UpdatedAt = 'updated_at',
  /** column name */
  Word = 'word'
}

export type PlayerPhrasesUpdates = {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: Maybe<PlayerPhrasesIncInput>;
  /** sets the columns of the filtered rows to the given values */
  _set?: Maybe<PlayerPhrasesSetInput>;
  /** filter the rows which have to be updated */
  where: PlayerPhrasesBoolExp;
};

/** aggregate var_pop on columns */
export type PlayerPhrasesVarPopFields = {
  stars?: Maybe<Scalars['Float']>;
};

/** aggregate var_samp on columns */
export type PlayerPhrasesVarSampFields = {
  stars?: Maybe<Scalars['Float']>;
};

/** aggregate variance on columns */
export type PlayerPhrasesVarianceFields = {
  stars?: Maybe<Scalars['Float']>;
};

/** columns and relationships of "players" */
export type Players = {
  client_uuid?: Maybe<Scalars['uuid']>;
  created_at: Scalars['timestamptz'];
  /** An object relationship */
  game: Games;
  game_id: Scalars['uuid'];
  id: Scalars['uuid'];
  team?: Maybe<Scalars['String']>;
  team_sequence?: Maybe<Scalars['Int']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  username?: Maybe<Scalars['String']>;
};

/** aggregated selection of "players" */
export type PlayersAggregate = {
  aggregate?: Maybe<PlayersAggregateFields>;
  nodes: Array<Players>;
};

export type PlayersAggregateBoolExp = {
  count?: Maybe<PlayersAggregateBoolExpCount>;
};

export type PlayersAggregateBoolExpCount = {
  arguments?: Maybe<Array<PlayersSelectColumn>>;
  distinct?: Maybe<Scalars['Boolean']>;
  filter?: Maybe<PlayersBoolExp>;
  predicate: IntComparisonExp;
};

/** aggregate fields of "players" */
export type PlayersAggregateFields = {
  avg?: Maybe<PlayersAvgFields>;
  count: Scalars['Int'];
  max?: Maybe<PlayersMaxFields>;
  min?: Maybe<PlayersMinFields>;
  stddev?: Maybe<PlayersStddevFields>;
  stddev_pop?: Maybe<PlayersStddevPopFields>;
  stddev_samp?: Maybe<PlayersStddevSampFields>;
  sum?: Maybe<PlayersSumFields>;
  var_pop?: Maybe<PlayersVarPopFields>;
  var_samp?: Maybe<PlayersVarSampFields>;
  variance?: Maybe<PlayersVarianceFields>;
};


/** aggregate fields of "players" */
export type PlayersAggregateFieldsCountArgs = {
  columns?: Maybe<Array<PlayersSelectColumn>>;
  distinct?: Maybe<Scalars['Boolean']>;
};

/** order by aggregate values of table "players" */
export type PlayersAggregateOrderBy = {
  avg?: Maybe<PlayersAvgOrderBy>;
  count?: Maybe<OrderBy>;
  max?: Maybe<PlayersMaxOrderBy>;
  min?: Maybe<PlayersMinOrderBy>;
  stddev?: Maybe<PlayersStddevOrderBy>;
  stddev_pop?: Maybe<PlayersStddevPopOrderBy>;
  stddev_samp?: Maybe<PlayersStddevSampOrderBy>;
  sum?: Maybe<PlayersSumOrderBy>;
  var_pop?: Maybe<PlayersVarPopOrderBy>;
  var_samp?: Maybe<PlayersVarSampOrderBy>;
  variance?: Maybe<PlayersVarianceOrderBy>;
};

/** input type for inserting array relation for remote table "players" */
export type PlayersArrRelInsertInput = {
  data: Array<PlayersInsertInput>;
  /** upsert condition */
  on_conflict?: Maybe<PlayersOnConflict>;
};

/** aggregate avg on columns */
export type PlayersAvgFields = {
  team_sequence?: Maybe<Scalars['Float']>;
};

/** order by avg() on columns of table "players" */
export type PlayersAvgOrderBy = {
  team_sequence?: Maybe<OrderBy>;
};

/** Boolean expression to filter rows from the table "players". All fields are combined with a logical 'AND'. */
export type PlayersBoolExp = {
  _and?: Maybe<Array<PlayersBoolExp>>;
  _not?: Maybe<PlayersBoolExp>;
  _or?: Maybe<Array<PlayersBoolExp>>;
  client_uuid?: Maybe<UuidComparisonExp>;
  created_at?: Maybe<TimestamptzComparisonExp>;
  game?: Maybe<GamesBoolExp>;
  game_id?: Maybe<UuidComparisonExp>;
  id?: Maybe<UuidComparisonExp>;
  team?: Maybe<StringComparisonExp>;
  team_sequence?: Maybe<IntComparisonExp>;
  updated_at?: Maybe<TimestamptzComparisonExp>;
  username?: Maybe<StringComparisonExp>;
};

/** unique or primary key constraints on table "players" */
export enum PlayersConstraint {
  /** unique or primary key constraint on columns "client_uuid", "game_id" */
  PlayersClientUuidGameIdKey = 'players_client_uuid_game_id_key',
  /** unique or primary key constraint on columns "id" */
  PlayersPkey = 'players_pkey'
}

/** input type for incrementing numeric columns in table "players" */
export type PlayersIncInput = {
  team_sequence?: Maybe<Scalars['Int']>;
};

/** input type for inserting data into table "players" */
export type PlayersInsertInput = {
  client_uuid?: Maybe<Scalars['uuid']>;
  created_at?: Maybe<Scalars['timestamptz']>;
  game?: Maybe<GamesObjRelInsertInput>;
  game_id?: Maybe<Scalars['uuid']>;
  id?: Maybe<Scalars['uuid']>;
  team?: Maybe<Scalars['String']>;
  team_sequence?: Maybe<Scalars['Int']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  username?: Maybe<Scalars['String']>;
};

/** aggregate max on columns */
export type PlayersMaxFields = {
  client_uuid?: Maybe<Scalars['uuid']>;
  created_at?: Maybe<Scalars['timestamptz']>;
  game_id?: Maybe<Scalars['uuid']>;
  id?: Maybe<Scalars['uuid']>;
  team?: Maybe<Scalars['String']>;
  team_sequence?: Maybe<Scalars['Int']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  username?: Maybe<Scalars['String']>;
};

/** order by max() on columns of table "players" */
export type PlayersMaxOrderBy = {
  client_uuid?: Maybe<OrderBy>;
  created_at?: Maybe<OrderBy>;
  game_id?: Maybe<OrderBy>;
  id?: Maybe<OrderBy>;
  team?: Maybe<OrderBy>;
  team_sequence?: Maybe<OrderBy>;
  updated_at?: Maybe<OrderBy>;
  username?: Maybe<OrderBy>;
};

/** aggregate min on columns */
export type PlayersMinFields = {
  client_uuid?: Maybe<Scalars['uuid']>;
  created_at?: Maybe<Scalars['timestamptz']>;
  game_id?: Maybe<Scalars['uuid']>;
  id?: Maybe<Scalars['uuid']>;
  team?: Maybe<Scalars['String']>;
  team_sequence?: Maybe<Scalars['Int']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  username?: Maybe<Scalars['String']>;
};

/** order by min() on columns of table "players" */
export type PlayersMinOrderBy = {
  client_uuid?: Maybe<OrderBy>;
  created_at?: Maybe<OrderBy>;
  game_id?: Maybe<OrderBy>;
  id?: Maybe<OrderBy>;
  team?: Maybe<OrderBy>;
  team_sequence?: Maybe<OrderBy>;
  updated_at?: Maybe<OrderBy>;
  username?: Maybe<OrderBy>;
};

/** response of any mutation on the table "players" */
export type PlayersMutationResponse = {
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int'];
  /** data from the rows affected by the mutation */
  returning: Array<Players>;
};

/** input type for inserting object relation for remote table "players" */
export type PlayersObjRelInsertInput = {
  data: PlayersInsertInput;
  /** upsert condition */
  on_conflict?: Maybe<PlayersOnConflict>;
};

/** on_conflict condition type for table "players" */
export type PlayersOnConflict = {
  constraint: PlayersConstraint;
  update_columns?: Array<PlayersUpdateColumn>;
  where?: Maybe<PlayersBoolExp>;
};

/** Ordering options when selecting data from "players". */
export type PlayersOrderBy = {
  client_uuid?: Maybe<OrderBy>;
  created_at?: Maybe<OrderBy>;
  game?: Maybe<GamesOrderBy>;
  game_id?: Maybe<OrderBy>;
  id?: Maybe<OrderBy>;
  team?: Maybe<OrderBy>;
  team_sequence?: Maybe<OrderBy>;
  updated_at?: Maybe<OrderBy>;
  username?: Maybe<OrderBy>;
};

/** primary key columns input for table: players */
export type PlayersPkColumnsInput = {
  id: Scalars['uuid'];
};

/** select columns of table "players" */
export enum PlayersSelectColumn {
  /** column name */
  ClientUuid = 'client_uuid',
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  GameId = 'game_id',
  /** column name */
  Id = 'id',
  /** column name */
  Team = 'team',
  /** column name */
  TeamSequence = 'team_sequence',
  /** column name */
  UpdatedAt = 'updated_at',
  /** column name */
  Username = 'username'
}

/** input type for updating data in table "players" */
export type PlayersSetInput = {
  client_uuid?: Maybe<Scalars['uuid']>;
  created_at?: Maybe<Scalars['timestamptz']>;
  game_id?: Maybe<Scalars['uuid']>;
  id?: Maybe<Scalars['uuid']>;
  team?: Maybe<Scalars['String']>;
  team_sequence?: Maybe<Scalars['Int']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  username?: Maybe<Scalars['String']>;
};

/** aggregate stddev on columns */
export type PlayersStddevFields = {
  team_sequence?: Maybe<Scalars['Float']>;
};

/** order by stddev() on columns of table "players" */
export type PlayersStddevOrderBy = {
  team_sequence?: Maybe<OrderBy>;
};

/** aggregate stddev_pop on columns */
export type PlayersStddevPopFields = {
  team_sequence?: Maybe<Scalars['Float']>;
};

/** order by stddev_pop() on columns of table "players" */
export type PlayersStddevPopOrderBy = {
  team_sequence?: Maybe<OrderBy>;
};

/** aggregate stddev_samp on columns */
export type PlayersStddevSampFields = {
  team_sequence?: Maybe<Scalars['Float']>;
};

/** order by stddev_samp() on columns of table "players" */
export type PlayersStddevSampOrderBy = {
  team_sequence?: Maybe<OrderBy>;
};

/** Streaming cursor of the table "players" */
export type PlayersStreamCursorInput = {
  /** Stream column input with initial value */
  initial_value: PlayersStreamCursorValueInput;
  /** cursor ordering */
  ordering?: Maybe<CursorOrdering>;
};

/** Initial value of the column from where the streaming should start */
export type PlayersStreamCursorValueInput = {
  client_uuid?: Maybe<Scalars['uuid']>;
  created_at?: Maybe<Scalars['timestamptz']>;
  game_id?: Maybe<Scalars['uuid']>;
  id?: Maybe<Scalars['uuid']>;
  team?: Maybe<Scalars['String']>;
  team_sequence?: Maybe<Scalars['Int']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  username?: Maybe<Scalars['String']>;
};

/** aggregate sum on columns */
export type PlayersSumFields = {
  team_sequence?: Maybe<Scalars['Int']>;
};

/** order by sum() on columns of table "players" */
export type PlayersSumOrderBy = {
  team_sequence?: Maybe<OrderBy>;
};

/** update columns of table "players" */
export enum PlayersUpdateColumn {
  /** column name */
  ClientUuid = 'client_uuid',
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  GameId = 'game_id',
  /** column name */
  Id = 'id',
  /** column name */
  Team = 'team',
  /** column name */
  TeamSequence = 'team_sequence',
  /** column name */
  UpdatedAt = 'updated_at',
  /** column name */
  Username = 'username'
}

export type PlayersUpdates = {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: Maybe<PlayersIncInput>;
  /** sets the columns of the filtered rows to the given values */
  _set?: Maybe<PlayersSetInput>;
  /** filter the rows which have to be updated */
  where: PlayersBoolExp;
};

/** aggregate var_pop on columns */
export type PlayersVarPopFields = {
  team_sequence?: Maybe<Scalars['Float']>;
};

/** order by var_pop() on columns of table "players" */
export type PlayersVarPopOrderBy = {
  team_sequence?: Maybe<OrderBy>;
};

/** aggregate var_samp on columns */
export type PlayersVarSampFields = {
  team_sequence?: Maybe<Scalars['Float']>;
};

/** order by var_samp() on columns of table "players" */
export type PlayersVarSampOrderBy = {
  team_sequence?: Maybe<OrderBy>;
};

/** aggregate variance on columns */
export type PlayersVarianceFields = {
  team_sequence?: Maybe<Scalars['Float']>;
};

/** order by variance() on columns of table "players" */
export type PlayersVarianceOrderBy = {
  team_sequence?: Maybe<OrderBy>;
};

export type QueryRoot = {
  /** fetch data from the table: "ai_card_ratings" */
  ai_card_ratings: Array<AiCardRatings>;
  /** fetch aggregated fields from the table: "ai_card_ratings" */
  ai_card_ratings_aggregate: AiCardRatingsAggregate;
  /** fetch data from the table: "ai_card_ratings" using primary key columns */
  ai_card_ratings_by_pk?: Maybe<AiCardRatings>;
  /** An array relationship */
  cards: Array<Cards>;
  /** An aggregate relationship */
  cards_aggregate: CardsAggregate;
  /** fetch data from the table: "cards" using primary key columns */
  cards_by_pk?: Maybe<Cards>;
  /** fetch data from the table: "game_card_play_style" */
  game_card_play_style: Array<GameCardPlayStyle>;
  /** fetch aggregated fields from the table: "game_card_play_style" */
  game_card_play_style_aggregate: GameCardPlayStyleAggregate;
  /** fetch data from the table: "game_card_play_style" using primary key columns */
  game_card_play_style_by_pk?: Maybe<GameCardPlayStyle>;
  /** fetch data from the table: "game_state" */
  game_state: Array<GameState>;
  /** fetch aggregated fields from the table: "game_state" */
  game_state_aggregate: GameStateAggregate;
  /** fetch data from the table: "game_state" using primary key columns */
  game_state_by_pk?: Maybe<GameState>;
  /** fetch data from the table: "games" */
  games: Array<Games>;
  /** fetch aggregated fields from the table: "games" */
  games_aggregate: GamesAggregate;
  /** fetch data from the table: "games" using primary key columns */
  games_by_pk?: Maybe<Games>;
  /** fetch data from the table: "player_phrases" */
  player_phrases: Array<PlayerPhrases>;
  /** fetch aggregated fields from the table: "player_phrases" */
  player_phrases_aggregate: PlayerPhrasesAggregate;
  /** fetch data from the table: "player_phrases" using primary key columns */
  player_phrases_by_pk?: Maybe<PlayerPhrases>;
  /** An array relationship */
  players: Array<Players>;
  /** An aggregate relationship */
  players_aggregate: PlayersAggregate;
  /** fetch data from the table: "players" using primary key columns */
  players_by_pk?: Maybe<Players>;
  /** An array relationship */
  rounds: Array<Rounds>;
  /** An aggregate relationship */
  rounds_aggregate: RoundsAggregate;
  /** fetch data from the table: "rounds" using primary key columns */
  rounds_by_pk?: Maybe<Rounds>;
  /** fetch data from the table: "server_time" */
  server_time: Array<ServerTime>;
  /** fetch aggregated fields from the table: "server_time" */
  server_time_aggregate: ServerTimeAggregate;
  /** fetch data from the table: "turn_scorings" */
  turn_scorings: Array<TurnScorings>;
  /** fetch aggregated fields from the table: "turn_scorings" */
  turn_scorings_aggregate: TurnScoringsAggregate;
  /** fetch data from the table: "turn_scorings" using primary key columns */
  turn_scorings_by_pk?: Maybe<TurnScorings>;
  /** An array relationship */
  turns: Array<Turns>;
  /** An aggregate relationship */
  turns_aggregate: TurnsAggregate;
  /** fetch data from the table: "turns" using primary key columns */
  turns_by_pk?: Maybe<Turns>;
};


export type QueryRootAiCardRatingsArgs = {
  distinct_on?: Maybe<Array<AiCardRatingsSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<AiCardRatingsOrderBy>>;
  where?: Maybe<AiCardRatingsBoolExp>;
};


export type QueryRootAiCardRatingsAggregateArgs = {
  distinct_on?: Maybe<Array<AiCardRatingsSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<AiCardRatingsOrderBy>>;
  where?: Maybe<AiCardRatingsBoolExp>;
};


export type QueryRootAiCardRatingsByPkArgs = {
  id: Scalars['uuid'];
};


export type QueryRootCardsArgs = {
  distinct_on?: Maybe<Array<CardsSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<CardsOrderBy>>;
  where?: Maybe<CardsBoolExp>;
};


export type QueryRootCardsAggregateArgs = {
  distinct_on?: Maybe<Array<CardsSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<CardsOrderBy>>;
  where?: Maybe<CardsBoolExp>;
};


export type QueryRootCardsByPkArgs = {
  id: Scalars['uuid'];
};


export type QueryRootGameCardPlayStyleArgs = {
  distinct_on?: Maybe<Array<GameCardPlayStyleSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<GameCardPlayStyleOrderBy>>;
  where?: Maybe<GameCardPlayStyleBoolExp>;
};


export type QueryRootGameCardPlayStyleAggregateArgs = {
  distinct_on?: Maybe<Array<GameCardPlayStyleSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<GameCardPlayStyleOrderBy>>;
  where?: Maybe<GameCardPlayStyleBoolExp>;
};


export type QueryRootGameCardPlayStyleByPkArgs = {
  value: Scalars['String'];
};


export type QueryRootGameStateArgs = {
  distinct_on?: Maybe<Array<GameStateSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<GameStateOrderBy>>;
  where?: Maybe<GameStateBoolExp>;
};


export type QueryRootGameStateAggregateArgs = {
  distinct_on?: Maybe<Array<GameStateSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<GameStateOrderBy>>;
  where?: Maybe<GameStateBoolExp>;
};


export type QueryRootGameStateByPkArgs = {
  value: Scalars['String'];
};


export type QueryRootGamesArgs = {
  distinct_on?: Maybe<Array<GamesSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<GamesOrderBy>>;
  where?: Maybe<GamesBoolExp>;
};


export type QueryRootGamesAggregateArgs = {
  distinct_on?: Maybe<Array<GamesSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<GamesOrderBy>>;
  where?: Maybe<GamesBoolExp>;
};


export type QueryRootGamesByPkArgs = {
  id: Scalars['uuid'];
};


export type QueryRootPlayerPhrasesArgs = {
  distinct_on?: Maybe<Array<PlayerPhrasesSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<PlayerPhrasesOrderBy>>;
  where?: Maybe<PlayerPhrasesBoolExp>;
};


export type QueryRootPlayerPhrasesAggregateArgs = {
  distinct_on?: Maybe<Array<PlayerPhrasesSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<PlayerPhrasesOrderBy>>;
  where?: Maybe<PlayerPhrasesBoolExp>;
};


export type QueryRootPlayerPhrasesByPkArgs = {
  id: Scalars['uuid'];
};


export type QueryRootPlayersArgs = {
  distinct_on?: Maybe<Array<PlayersSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<PlayersOrderBy>>;
  where?: Maybe<PlayersBoolExp>;
};


export type QueryRootPlayersAggregateArgs = {
  distinct_on?: Maybe<Array<PlayersSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<PlayersOrderBy>>;
  where?: Maybe<PlayersBoolExp>;
};


export type QueryRootPlayersByPkArgs = {
  id: Scalars['uuid'];
};


export type QueryRootRoundsArgs = {
  distinct_on?: Maybe<Array<RoundsSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<RoundsOrderBy>>;
  where?: Maybe<RoundsBoolExp>;
};


export type QueryRootRoundsAggregateArgs = {
  distinct_on?: Maybe<Array<RoundsSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<RoundsOrderBy>>;
  where?: Maybe<RoundsBoolExp>;
};


export type QueryRootRoundsByPkArgs = {
  id: Scalars['uuid'];
};


export type QueryRootServerTimeArgs = {
  distinct_on?: Maybe<Array<ServerTimeSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<ServerTimeOrderBy>>;
  where?: Maybe<ServerTimeBoolExp>;
};


export type QueryRootServerTimeAggregateArgs = {
  distinct_on?: Maybe<Array<ServerTimeSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<ServerTimeOrderBy>>;
  where?: Maybe<ServerTimeBoolExp>;
};


export type QueryRootTurnScoringsArgs = {
  distinct_on?: Maybe<Array<TurnScoringsSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<TurnScoringsOrderBy>>;
  where?: Maybe<TurnScoringsBoolExp>;
};


export type QueryRootTurnScoringsAggregateArgs = {
  distinct_on?: Maybe<Array<TurnScoringsSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<TurnScoringsOrderBy>>;
  where?: Maybe<TurnScoringsBoolExp>;
};


export type QueryRootTurnScoringsByPkArgs = {
  id: Scalars['uuid'];
};


export type QueryRootTurnsArgs = {
  distinct_on?: Maybe<Array<TurnsSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<TurnsOrderBy>>;
  where?: Maybe<TurnsBoolExp>;
};


export type QueryRootTurnsAggregateArgs = {
  distinct_on?: Maybe<Array<TurnsSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<TurnsOrderBy>>;
  where?: Maybe<TurnsBoolExp>;
};


export type QueryRootTurnsByPkArgs = {
  id: Scalars['uuid'];
};

/** columns and relationships of "rounds" */
export type Rounds = {
  created_at?: Maybe<Scalars['timestamptz']>;
  /** An object relationship */
  game: Games;
  game_id: Scalars['uuid'];
  id: Scalars['uuid'];
  order_sequence: Scalars['Int'];
  updated_at?: Maybe<Scalars['timestamptz']>;
  value: Scalars['String'];
};

/** aggregated selection of "rounds" */
export type RoundsAggregate = {
  aggregate?: Maybe<RoundsAggregateFields>;
  nodes: Array<Rounds>;
};

export type RoundsAggregateBoolExp = {
  count?: Maybe<RoundsAggregateBoolExpCount>;
};

export type RoundsAggregateBoolExpCount = {
  arguments?: Maybe<Array<RoundsSelectColumn>>;
  distinct?: Maybe<Scalars['Boolean']>;
  filter?: Maybe<RoundsBoolExp>;
  predicate: IntComparisonExp;
};

/** aggregate fields of "rounds" */
export type RoundsAggregateFields = {
  avg?: Maybe<RoundsAvgFields>;
  count: Scalars['Int'];
  max?: Maybe<RoundsMaxFields>;
  min?: Maybe<RoundsMinFields>;
  stddev?: Maybe<RoundsStddevFields>;
  stddev_pop?: Maybe<RoundsStddevPopFields>;
  stddev_samp?: Maybe<RoundsStddevSampFields>;
  sum?: Maybe<RoundsSumFields>;
  var_pop?: Maybe<RoundsVarPopFields>;
  var_samp?: Maybe<RoundsVarSampFields>;
  variance?: Maybe<RoundsVarianceFields>;
};


/** aggregate fields of "rounds" */
export type RoundsAggregateFieldsCountArgs = {
  columns?: Maybe<Array<RoundsSelectColumn>>;
  distinct?: Maybe<Scalars['Boolean']>;
};

/** order by aggregate values of table "rounds" */
export type RoundsAggregateOrderBy = {
  avg?: Maybe<RoundsAvgOrderBy>;
  count?: Maybe<OrderBy>;
  max?: Maybe<RoundsMaxOrderBy>;
  min?: Maybe<RoundsMinOrderBy>;
  stddev?: Maybe<RoundsStddevOrderBy>;
  stddev_pop?: Maybe<RoundsStddevPopOrderBy>;
  stddev_samp?: Maybe<RoundsStddevSampOrderBy>;
  sum?: Maybe<RoundsSumOrderBy>;
  var_pop?: Maybe<RoundsVarPopOrderBy>;
  var_samp?: Maybe<RoundsVarSampOrderBy>;
  variance?: Maybe<RoundsVarianceOrderBy>;
};

/** input type for inserting array relation for remote table "rounds" */
export type RoundsArrRelInsertInput = {
  data: Array<RoundsInsertInput>;
  /** upsert condition */
  on_conflict?: Maybe<RoundsOnConflict>;
};

/** aggregate avg on columns */
export type RoundsAvgFields = {
  order_sequence?: Maybe<Scalars['Float']>;
};

/** order by avg() on columns of table "rounds" */
export type RoundsAvgOrderBy = {
  order_sequence?: Maybe<OrderBy>;
};

/** Boolean expression to filter rows from the table "rounds". All fields are combined with a logical 'AND'. */
export type RoundsBoolExp = {
  _and?: Maybe<Array<RoundsBoolExp>>;
  _not?: Maybe<RoundsBoolExp>;
  _or?: Maybe<Array<RoundsBoolExp>>;
  created_at?: Maybe<TimestamptzComparisonExp>;
  game?: Maybe<GamesBoolExp>;
  game_id?: Maybe<UuidComparisonExp>;
  id?: Maybe<UuidComparisonExp>;
  order_sequence?: Maybe<IntComparisonExp>;
  updated_at?: Maybe<TimestamptzComparisonExp>;
  value?: Maybe<StringComparisonExp>;
};

/** unique or primary key constraints on table "rounds" */
export enum RoundsConstraint {
  /** unique or primary key constraint on columns "id" */
  RoundsPkey = 'rounds_pkey'
}

/** input type for incrementing numeric columns in table "rounds" */
export type RoundsIncInput = {
  order_sequence?: Maybe<Scalars['Int']>;
};

/** input type for inserting data into table "rounds" */
export type RoundsInsertInput = {
  created_at?: Maybe<Scalars['timestamptz']>;
  game?: Maybe<GamesObjRelInsertInput>;
  game_id?: Maybe<Scalars['uuid']>;
  id?: Maybe<Scalars['uuid']>;
  order_sequence?: Maybe<Scalars['Int']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  value?: Maybe<Scalars['String']>;
};

/** aggregate max on columns */
export type RoundsMaxFields = {
  created_at?: Maybe<Scalars['timestamptz']>;
  game_id?: Maybe<Scalars['uuid']>;
  id?: Maybe<Scalars['uuid']>;
  order_sequence?: Maybe<Scalars['Int']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  value?: Maybe<Scalars['String']>;
};

/** order by max() on columns of table "rounds" */
export type RoundsMaxOrderBy = {
  created_at?: Maybe<OrderBy>;
  game_id?: Maybe<OrderBy>;
  id?: Maybe<OrderBy>;
  order_sequence?: Maybe<OrderBy>;
  updated_at?: Maybe<OrderBy>;
  value?: Maybe<OrderBy>;
};

/** aggregate min on columns */
export type RoundsMinFields = {
  created_at?: Maybe<Scalars['timestamptz']>;
  game_id?: Maybe<Scalars['uuid']>;
  id?: Maybe<Scalars['uuid']>;
  order_sequence?: Maybe<Scalars['Int']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  value?: Maybe<Scalars['String']>;
};

/** order by min() on columns of table "rounds" */
export type RoundsMinOrderBy = {
  created_at?: Maybe<OrderBy>;
  game_id?: Maybe<OrderBy>;
  id?: Maybe<OrderBy>;
  order_sequence?: Maybe<OrderBy>;
  updated_at?: Maybe<OrderBy>;
  value?: Maybe<OrderBy>;
};

/** response of any mutation on the table "rounds" */
export type RoundsMutationResponse = {
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int'];
  /** data from the rows affected by the mutation */
  returning: Array<Rounds>;
};

/** on_conflict condition type for table "rounds" */
export type RoundsOnConflict = {
  constraint: RoundsConstraint;
  update_columns?: Array<RoundsUpdateColumn>;
  where?: Maybe<RoundsBoolExp>;
};

/** Ordering options when selecting data from "rounds". */
export type RoundsOrderBy = {
  created_at?: Maybe<OrderBy>;
  game?: Maybe<GamesOrderBy>;
  game_id?: Maybe<OrderBy>;
  id?: Maybe<OrderBy>;
  order_sequence?: Maybe<OrderBy>;
  updated_at?: Maybe<OrderBy>;
  value?: Maybe<OrderBy>;
};

/** primary key columns input for table: rounds */
export type RoundsPkColumnsInput = {
  id: Scalars['uuid'];
};

/** select columns of table "rounds" */
export enum RoundsSelectColumn {
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  GameId = 'game_id',
  /** column name */
  Id = 'id',
  /** column name */
  OrderSequence = 'order_sequence',
  /** column name */
  UpdatedAt = 'updated_at',
  /** column name */
  Value = 'value'
}

/** input type for updating data in table "rounds" */
export type RoundsSetInput = {
  created_at?: Maybe<Scalars['timestamptz']>;
  game_id?: Maybe<Scalars['uuid']>;
  id?: Maybe<Scalars['uuid']>;
  order_sequence?: Maybe<Scalars['Int']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  value?: Maybe<Scalars['String']>;
};

/** aggregate stddev on columns */
export type RoundsStddevFields = {
  order_sequence?: Maybe<Scalars['Float']>;
};

/** order by stddev() on columns of table "rounds" */
export type RoundsStddevOrderBy = {
  order_sequence?: Maybe<OrderBy>;
};

/** aggregate stddev_pop on columns */
export type RoundsStddevPopFields = {
  order_sequence?: Maybe<Scalars['Float']>;
};

/** order by stddev_pop() on columns of table "rounds" */
export type RoundsStddevPopOrderBy = {
  order_sequence?: Maybe<OrderBy>;
};

/** aggregate stddev_samp on columns */
export type RoundsStddevSampFields = {
  order_sequence?: Maybe<Scalars['Float']>;
};

/** order by stddev_samp() on columns of table "rounds" */
export type RoundsStddevSampOrderBy = {
  order_sequence?: Maybe<OrderBy>;
};

/** Streaming cursor of the table "rounds" */
export type RoundsStreamCursorInput = {
  /** Stream column input with initial value */
  initial_value: RoundsStreamCursorValueInput;
  /** cursor ordering */
  ordering?: Maybe<CursorOrdering>;
};

/** Initial value of the column from where the streaming should start */
export type RoundsStreamCursorValueInput = {
  created_at?: Maybe<Scalars['timestamptz']>;
  game_id?: Maybe<Scalars['uuid']>;
  id?: Maybe<Scalars['uuid']>;
  order_sequence?: Maybe<Scalars['Int']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  value?: Maybe<Scalars['String']>;
};

/** aggregate sum on columns */
export type RoundsSumFields = {
  order_sequence?: Maybe<Scalars['Int']>;
};

/** order by sum() on columns of table "rounds" */
export type RoundsSumOrderBy = {
  order_sequence?: Maybe<OrderBy>;
};

/** update columns of table "rounds" */
export enum RoundsUpdateColumn {
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  GameId = 'game_id',
  /** column name */
  Id = 'id',
  /** column name */
  OrderSequence = 'order_sequence',
  /** column name */
  UpdatedAt = 'updated_at',
  /** column name */
  Value = 'value'
}

export type RoundsUpdates = {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: Maybe<RoundsIncInput>;
  /** sets the columns of the filtered rows to the given values */
  _set?: Maybe<RoundsSetInput>;
  /** filter the rows which have to be updated */
  where: RoundsBoolExp;
};

/** aggregate var_pop on columns */
export type RoundsVarPopFields = {
  order_sequence?: Maybe<Scalars['Float']>;
};

/** order by var_pop() on columns of table "rounds" */
export type RoundsVarPopOrderBy = {
  order_sequence?: Maybe<OrderBy>;
};

/** aggregate var_samp on columns */
export type RoundsVarSampFields = {
  order_sequence?: Maybe<Scalars['Float']>;
};

/** order by var_samp() on columns of table "rounds" */
export type RoundsVarSampOrderBy = {
  order_sequence?: Maybe<OrderBy>;
};

/** aggregate variance on columns */
export type RoundsVarianceFields = {
  order_sequence?: Maybe<Scalars['Float']>;
};

/** order by variance() on columns of table "rounds" */
export type RoundsVarianceOrderBy = {
  order_sequence?: Maybe<OrderBy>;
};

/** columns and relationships of "server_time" */
export type ServerTime = {
  now?: Maybe<Scalars['timestamptz']>;
};

/** aggregated selection of "server_time" */
export type ServerTimeAggregate = {
  aggregate?: Maybe<ServerTimeAggregateFields>;
  nodes: Array<ServerTime>;
};

/** aggregate fields of "server_time" */
export type ServerTimeAggregateFields = {
  count: Scalars['Int'];
  max?: Maybe<ServerTimeMaxFields>;
  min?: Maybe<ServerTimeMinFields>;
};


/** aggregate fields of "server_time" */
export type ServerTimeAggregateFieldsCountArgs = {
  columns?: Maybe<Array<ServerTimeSelectColumn>>;
  distinct?: Maybe<Scalars['Boolean']>;
};

/** Boolean expression to filter rows from the table "server_time". All fields are combined with a logical 'AND'. */
export type ServerTimeBoolExp = {
  _and?: Maybe<Array<ServerTimeBoolExp>>;
  _not?: Maybe<ServerTimeBoolExp>;
  _or?: Maybe<Array<ServerTimeBoolExp>>;
  now?: Maybe<TimestamptzComparisonExp>;
};

/** aggregate max on columns */
export type ServerTimeMaxFields = {
  now?: Maybe<Scalars['timestamptz']>;
};

/** aggregate min on columns */
export type ServerTimeMinFields = {
  now?: Maybe<Scalars['timestamptz']>;
};

/** Ordering options when selecting data from "server_time". */
export type ServerTimeOrderBy = {
  now?: Maybe<OrderBy>;
};

/** select columns of table "server_time" */
export enum ServerTimeSelectColumn {
  /** column name */
  Now = 'now'
}

/** Streaming cursor of the table "server_time" */
export type ServerTimeStreamCursorInput = {
  /** Stream column input with initial value */
  initial_value: ServerTimeStreamCursorValueInput;
  /** cursor ordering */
  ordering?: Maybe<CursorOrdering>;
};

/** Initial value of the column from where the streaming should start */
export type ServerTimeStreamCursorValueInput = {
  now?: Maybe<Scalars['timestamptz']>;
};


/** Boolean expression to compare columns of type "smallint". All fields are combined with logical 'AND'. */
export type SmallintComparisonExp = {
  _eq?: Maybe<Scalars['smallint']>;
  _gt?: Maybe<Scalars['smallint']>;
  _gte?: Maybe<Scalars['smallint']>;
  _in?: Maybe<Array<Scalars['smallint']>>;
  _is_null?: Maybe<Scalars['Boolean']>;
  _lt?: Maybe<Scalars['smallint']>;
  _lte?: Maybe<Scalars['smallint']>;
  _neq?: Maybe<Scalars['smallint']>;
  _nin?: Maybe<Array<Scalars['smallint']>>;
};

export type SubscriptionRoot = {
  /** fetch data from the table: "ai_card_ratings" */
  ai_card_ratings: Array<AiCardRatings>;
  /** fetch aggregated fields from the table: "ai_card_ratings" */
  ai_card_ratings_aggregate: AiCardRatingsAggregate;
  /** fetch data from the table: "ai_card_ratings" using primary key columns */
  ai_card_ratings_by_pk?: Maybe<AiCardRatings>;
  /** fetch data from the table in a streaming manner: "ai_card_ratings" */
  ai_card_ratings_stream: Array<AiCardRatings>;
  /** An array relationship */
  cards: Array<Cards>;
  /** An aggregate relationship */
  cards_aggregate: CardsAggregate;
  /** fetch data from the table: "cards" using primary key columns */
  cards_by_pk?: Maybe<Cards>;
  /** fetch data from the table in a streaming manner: "cards" */
  cards_stream: Array<Cards>;
  /** fetch data from the table: "game_card_play_style" */
  game_card_play_style: Array<GameCardPlayStyle>;
  /** fetch aggregated fields from the table: "game_card_play_style" */
  game_card_play_style_aggregate: GameCardPlayStyleAggregate;
  /** fetch data from the table: "game_card_play_style" using primary key columns */
  game_card_play_style_by_pk?: Maybe<GameCardPlayStyle>;
  /** fetch data from the table in a streaming manner: "game_card_play_style" */
  game_card_play_style_stream: Array<GameCardPlayStyle>;
  /** fetch data from the table: "game_state" */
  game_state: Array<GameState>;
  /** fetch aggregated fields from the table: "game_state" */
  game_state_aggregate: GameStateAggregate;
  /** fetch data from the table: "game_state" using primary key columns */
  game_state_by_pk?: Maybe<GameState>;
  /** fetch data from the table in a streaming manner: "game_state" */
  game_state_stream: Array<GameState>;
  /** fetch data from the table: "games" */
  games: Array<Games>;
  /** fetch aggregated fields from the table: "games" */
  games_aggregate: GamesAggregate;
  /** fetch data from the table: "games" using primary key columns */
  games_by_pk?: Maybe<Games>;
  /** fetch data from the table in a streaming manner: "games" */
  games_stream: Array<Games>;
  /** fetch data from the table: "player_phrases" */
  player_phrases: Array<PlayerPhrases>;
  /** fetch aggregated fields from the table: "player_phrases" */
  player_phrases_aggregate: PlayerPhrasesAggregate;
  /** fetch data from the table: "player_phrases" using primary key columns */
  player_phrases_by_pk?: Maybe<PlayerPhrases>;
  /** fetch data from the table in a streaming manner: "player_phrases" */
  player_phrases_stream: Array<PlayerPhrases>;
  /** An array relationship */
  players: Array<Players>;
  /** An aggregate relationship */
  players_aggregate: PlayersAggregate;
  /** fetch data from the table: "players" using primary key columns */
  players_by_pk?: Maybe<Players>;
  /** fetch data from the table in a streaming manner: "players" */
  players_stream: Array<Players>;
  /** An array relationship */
  rounds: Array<Rounds>;
  /** An aggregate relationship */
  rounds_aggregate: RoundsAggregate;
  /** fetch data from the table: "rounds" using primary key columns */
  rounds_by_pk?: Maybe<Rounds>;
  /** fetch data from the table in a streaming manner: "rounds" */
  rounds_stream: Array<Rounds>;
  /** fetch data from the table: "server_time" */
  server_time: Array<ServerTime>;
  /** fetch aggregated fields from the table: "server_time" */
  server_time_aggregate: ServerTimeAggregate;
  /** fetch data from the table in a streaming manner: "server_time" */
  server_time_stream: Array<ServerTime>;
  /** fetch data from the table: "turn_scorings" */
  turn_scorings: Array<TurnScorings>;
  /** fetch aggregated fields from the table: "turn_scorings" */
  turn_scorings_aggregate: TurnScoringsAggregate;
  /** fetch data from the table: "turn_scorings" using primary key columns */
  turn_scorings_by_pk?: Maybe<TurnScorings>;
  /** fetch data from the table in a streaming manner: "turn_scorings" */
  turn_scorings_stream: Array<TurnScorings>;
  /** An array relationship */
  turns: Array<Turns>;
  /** An aggregate relationship */
  turns_aggregate: TurnsAggregate;
  /** fetch data from the table: "turns" using primary key columns */
  turns_by_pk?: Maybe<Turns>;
  /** fetch data from the table in a streaming manner: "turns" */
  turns_stream: Array<Turns>;
};


export type SubscriptionRootAiCardRatingsArgs = {
  distinct_on?: Maybe<Array<AiCardRatingsSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<AiCardRatingsOrderBy>>;
  where?: Maybe<AiCardRatingsBoolExp>;
};


export type SubscriptionRootAiCardRatingsAggregateArgs = {
  distinct_on?: Maybe<Array<AiCardRatingsSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<AiCardRatingsOrderBy>>;
  where?: Maybe<AiCardRatingsBoolExp>;
};


export type SubscriptionRootAiCardRatingsByPkArgs = {
  id: Scalars['uuid'];
};


export type SubscriptionRootAiCardRatingsStreamArgs = {
  batch_size: Scalars['Int'];
  cursor: Array<Maybe<AiCardRatingsStreamCursorInput>>;
  where?: Maybe<AiCardRatingsBoolExp>;
};


export type SubscriptionRootCardsArgs = {
  distinct_on?: Maybe<Array<CardsSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<CardsOrderBy>>;
  where?: Maybe<CardsBoolExp>;
};


export type SubscriptionRootCardsAggregateArgs = {
  distinct_on?: Maybe<Array<CardsSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<CardsOrderBy>>;
  where?: Maybe<CardsBoolExp>;
};


export type SubscriptionRootCardsByPkArgs = {
  id: Scalars['uuid'];
};


export type SubscriptionRootCardsStreamArgs = {
  batch_size: Scalars['Int'];
  cursor: Array<Maybe<CardsStreamCursorInput>>;
  where?: Maybe<CardsBoolExp>;
};


export type SubscriptionRootGameCardPlayStyleArgs = {
  distinct_on?: Maybe<Array<GameCardPlayStyleSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<GameCardPlayStyleOrderBy>>;
  where?: Maybe<GameCardPlayStyleBoolExp>;
};


export type SubscriptionRootGameCardPlayStyleAggregateArgs = {
  distinct_on?: Maybe<Array<GameCardPlayStyleSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<GameCardPlayStyleOrderBy>>;
  where?: Maybe<GameCardPlayStyleBoolExp>;
};


export type SubscriptionRootGameCardPlayStyleByPkArgs = {
  value: Scalars['String'];
};


export type SubscriptionRootGameCardPlayStyleStreamArgs = {
  batch_size: Scalars['Int'];
  cursor: Array<Maybe<GameCardPlayStyleStreamCursorInput>>;
  where?: Maybe<GameCardPlayStyleBoolExp>;
};


export type SubscriptionRootGameStateArgs = {
  distinct_on?: Maybe<Array<GameStateSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<GameStateOrderBy>>;
  where?: Maybe<GameStateBoolExp>;
};


export type SubscriptionRootGameStateAggregateArgs = {
  distinct_on?: Maybe<Array<GameStateSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<GameStateOrderBy>>;
  where?: Maybe<GameStateBoolExp>;
};


export type SubscriptionRootGameStateByPkArgs = {
  value: Scalars['String'];
};


export type SubscriptionRootGameStateStreamArgs = {
  batch_size: Scalars['Int'];
  cursor: Array<Maybe<GameStateStreamCursorInput>>;
  where?: Maybe<GameStateBoolExp>;
};


export type SubscriptionRootGamesArgs = {
  distinct_on?: Maybe<Array<GamesSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<GamesOrderBy>>;
  where?: Maybe<GamesBoolExp>;
};


export type SubscriptionRootGamesAggregateArgs = {
  distinct_on?: Maybe<Array<GamesSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<GamesOrderBy>>;
  where?: Maybe<GamesBoolExp>;
};


export type SubscriptionRootGamesByPkArgs = {
  id: Scalars['uuid'];
};


export type SubscriptionRootGamesStreamArgs = {
  batch_size: Scalars['Int'];
  cursor: Array<Maybe<GamesStreamCursorInput>>;
  where?: Maybe<GamesBoolExp>;
};


export type SubscriptionRootPlayerPhrasesArgs = {
  distinct_on?: Maybe<Array<PlayerPhrasesSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<PlayerPhrasesOrderBy>>;
  where?: Maybe<PlayerPhrasesBoolExp>;
};


export type SubscriptionRootPlayerPhrasesAggregateArgs = {
  distinct_on?: Maybe<Array<PlayerPhrasesSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<PlayerPhrasesOrderBy>>;
  where?: Maybe<PlayerPhrasesBoolExp>;
};


export type SubscriptionRootPlayerPhrasesByPkArgs = {
  id: Scalars['uuid'];
};


export type SubscriptionRootPlayerPhrasesStreamArgs = {
  batch_size: Scalars['Int'];
  cursor: Array<Maybe<PlayerPhrasesStreamCursorInput>>;
  where?: Maybe<PlayerPhrasesBoolExp>;
};


export type SubscriptionRootPlayersArgs = {
  distinct_on?: Maybe<Array<PlayersSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<PlayersOrderBy>>;
  where?: Maybe<PlayersBoolExp>;
};


export type SubscriptionRootPlayersAggregateArgs = {
  distinct_on?: Maybe<Array<PlayersSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<PlayersOrderBy>>;
  where?: Maybe<PlayersBoolExp>;
};


export type SubscriptionRootPlayersByPkArgs = {
  id: Scalars['uuid'];
};


export type SubscriptionRootPlayersStreamArgs = {
  batch_size: Scalars['Int'];
  cursor: Array<Maybe<PlayersStreamCursorInput>>;
  where?: Maybe<PlayersBoolExp>;
};


export type SubscriptionRootRoundsArgs = {
  distinct_on?: Maybe<Array<RoundsSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<RoundsOrderBy>>;
  where?: Maybe<RoundsBoolExp>;
};


export type SubscriptionRootRoundsAggregateArgs = {
  distinct_on?: Maybe<Array<RoundsSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<RoundsOrderBy>>;
  where?: Maybe<RoundsBoolExp>;
};


export type SubscriptionRootRoundsByPkArgs = {
  id: Scalars['uuid'];
};


export type SubscriptionRootRoundsStreamArgs = {
  batch_size: Scalars['Int'];
  cursor: Array<Maybe<RoundsStreamCursorInput>>;
  where?: Maybe<RoundsBoolExp>;
};


export type SubscriptionRootServerTimeArgs = {
  distinct_on?: Maybe<Array<ServerTimeSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<ServerTimeOrderBy>>;
  where?: Maybe<ServerTimeBoolExp>;
};


export type SubscriptionRootServerTimeAggregateArgs = {
  distinct_on?: Maybe<Array<ServerTimeSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<ServerTimeOrderBy>>;
  where?: Maybe<ServerTimeBoolExp>;
};


export type SubscriptionRootServerTimeStreamArgs = {
  batch_size: Scalars['Int'];
  cursor: Array<Maybe<ServerTimeStreamCursorInput>>;
  where?: Maybe<ServerTimeBoolExp>;
};


export type SubscriptionRootTurnScoringsArgs = {
  distinct_on?: Maybe<Array<TurnScoringsSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<TurnScoringsOrderBy>>;
  where?: Maybe<TurnScoringsBoolExp>;
};


export type SubscriptionRootTurnScoringsAggregateArgs = {
  distinct_on?: Maybe<Array<TurnScoringsSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<TurnScoringsOrderBy>>;
  where?: Maybe<TurnScoringsBoolExp>;
};


export type SubscriptionRootTurnScoringsByPkArgs = {
  id: Scalars['uuid'];
};


export type SubscriptionRootTurnScoringsStreamArgs = {
  batch_size: Scalars['Int'];
  cursor: Array<Maybe<TurnScoringsStreamCursorInput>>;
  where?: Maybe<TurnScoringsBoolExp>;
};


export type SubscriptionRootTurnsArgs = {
  distinct_on?: Maybe<Array<TurnsSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<TurnsOrderBy>>;
  where?: Maybe<TurnsBoolExp>;
};


export type SubscriptionRootTurnsAggregateArgs = {
  distinct_on?: Maybe<Array<TurnsSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<TurnsOrderBy>>;
  where?: Maybe<TurnsBoolExp>;
};


export type SubscriptionRootTurnsByPkArgs = {
  id: Scalars['uuid'];
};


export type SubscriptionRootTurnsStreamArgs = {
  batch_size: Scalars['Int'];
  cursor: Array<Maybe<TurnsStreamCursorInput>>;
  where?: Maybe<TurnsBoolExp>;
};


/** Boolean expression to compare columns of type "timestamptz". All fields are combined with logical 'AND'. */
export type TimestamptzComparisonExp = {
  _eq?: Maybe<Scalars['timestamptz']>;
  _gt?: Maybe<Scalars['timestamptz']>;
  _gte?: Maybe<Scalars['timestamptz']>;
  _in?: Maybe<Array<Scalars['timestamptz']>>;
  _is_null?: Maybe<Scalars['Boolean']>;
  _lt?: Maybe<Scalars['timestamptz']>;
  _lte?: Maybe<Scalars['timestamptz']>;
  _neq?: Maybe<Scalars['timestamptz']>;
  _nin?: Maybe<Array<Scalars['timestamptz']>>;
};

/** columns and relationships of "turn_scorings" */
export type TurnScorings = {
  card_id: Scalars['uuid'];
  created_at: Scalars['timestamptz'];
  ended_at: Scalars['timestamptz'];
  id: Scalars['uuid'];
  score: Scalars['Int'];
  started_at: Scalars['timestamptz'];
  status: Scalars['String'];
  /** An object relationship */
  turn: Turns;
  turn_id: Scalars['uuid'];
  updated_at?: Maybe<Scalars['timestamptz']>;
};

/** aggregated selection of "turn_scorings" */
export type TurnScoringsAggregate = {
  aggregate?: Maybe<TurnScoringsAggregateFields>;
  nodes: Array<TurnScorings>;
};

export type TurnScoringsAggregateBoolExp = {
  count?: Maybe<TurnScoringsAggregateBoolExpCount>;
};

export type TurnScoringsAggregateBoolExpCount = {
  arguments?: Maybe<Array<TurnScoringsSelectColumn>>;
  distinct?: Maybe<Scalars['Boolean']>;
  filter?: Maybe<TurnScoringsBoolExp>;
  predicate: IntComparisonExp;
};

/** aggregate fields of "turn_scorings" */
export type TurnScoringsAggregateFields = {
  avg?: Maybe<TurnScoringsAvgFields>;
  count: Scalars['Int'];
  max?: Maybe<TurnScoringsMaxFields>;
  min?: Maybe<TurnScoringsMinFields>;
  stddev?: Maybe<TurnScoringsStddevFields>;
  stddev_pop?: Maybe<TurnScoringsStddevPopFields>;
  stddev_samp?: Maybe<TurnScoringsStddevSampFields>;
  sum?: Maybe<TurnScoringsSumFields>;
  var_pop?: Maybe<TurnScoringsVarPopFields>;
  var_samp?: Maybe<TurnScoringsVarSampFields>;
  variance?: Maybe<TurnScoringsVarianceFields>;
};


/** aggregate fields of "turn_scorings" */
export type TurnScoringsAggregateFieldsCountArgs = {
  columns?: Maybe<Array<TurnScoringsSelectColumn>>;
  distinct?: Maybe<Scalars['Boolean']>;
};

/** order by aggregate values of table "turn_scorings" */
export type TurnScoringsAggregateOrderBy = {
  avg?: Maybe<TurnScoringsAvgOrderBy>;
  count?: Maybe<OrderBy>;
  max?: Maybe<TurnScoringsMaxOrderBy>;
  min?: Maybe<TurnScoringsMinOrderBy>;
  stddev?: Maybe<TurnScoringsStddevOrderBy>;
  stddev_pop?: Maybe<TurnScoringsStddevPopOrderBy>;
  stddev_samp?: Maybe<TurnScoringsStddevSampOrderBy>;
  sum?: Maybe<TurnScoringsSumOrderBy>;
  var_pop?: Maybe<TurnScoringsVarPopOrderBy>;
  var_samp?: Maybe<TurnScoringsVarSampOrderBy>;
  variance?: Maybe<TurnScoringsVarianceOrderBy>;
};

/** input type for inserting array relation for remote table "turn_scorings" */
export type TurnScoringsArrRelInsertInput = {
  data: Array<TurnScoringsInsertInput>;
  /** upsert condition */
  on_conflict?: Maybe<TurnScoringsOnConflict>;
};

/** aggregate avg on columns */
export type TurnScoringsAvgFields = {
  score?: Maybe<Scalars['Float']>;
};

/** order by avg() on columns of table "turn_scorings" */
export type TurnScoringsAvgOrderBy = {
  score?: Maybe<OrderBy>;
};

/** Boolean expression to filter rows from the table "turn_scorings". All fields are combined with a logical 'AND'. */
export type TurnScoringsBoolExp = {
  _and?: Maybe<Array<TurnScoringsBoolExp>>;
  _not?: Maybe<TurnScoringsBoolExp>;
  _or?: Maybe<Array<TurnScoringsBoolExp>>;
  card_id?: Maybe<UuidComparisonExp>;
  created_at?: Maybe<TimestamptzComparisonExp>;
  ended_at?: Maybe<TimestamptzComparisonExp>;
  id?: Maybe<UuidComparisonExp>;
  score?: Maybe<IntComparisonExp>;
  started_at?: Maybe<TimestamptzComparisonExp>;
  status?: Maybe<StringComparisonExp>;
  turn?: Maybe<TurnsBoolExp>;
  turn_id?: Maybe<UuidComparisonExp>;
  updated_at?: Maybe<TimestamptzComparisonExp>;
};

/** unique or primary key constraints on table "turn_scorings" */
export enum TurnScoringsConstraint {
  /** unique or primary key constraint on columns "id" */
  TurnScoringsPkey = 'turn_scorings_pkey'
}

/** input type for incrementing numeric columns in table "turn_scorings" */
export type TurnScoringsIncInput = {
  score?: Maybe<Scalars['Int']>;
};

/** input type for inserting data into table "turn_scorings" */
export type TurnScoringsInsertInput = {
  card_id?: Maybe<Scalars['uuid']>;
  created_at?: Maybe<Scalars['timestamptz']>;
  ended_at?: Maybe<Scalars['timestamptz']>;
  id?: Maybe<Scalars['uuid']>;
  score?: Maybe<Scalars['Int']>;
  started_at?: Maybe<Scalars['timestamptz']>;
  status?: Maybe<Scalars['String']>;
  turn?: Maybe<TurnsObjRelInsertInput>;
  turn_id?: Maybe<Scalars['uuid']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
};

/** aggregate max on columns */
export type TurnScoringsMaxFields = {
  card_id?: Maybe<Scalars['uuid']>;
  created_at?: Maybe<Scalars['timestamptz']>;
  ended_at?: Maybe<Scalars['timestamptz']>;
  id?: Maybe<Scalars['uuid']>;
  score?: Maybe<Scalars['Int']>;
  started_at?: Maybe<Scalars['timestamptz']>;
  status?: Maybe<Scalars['String']>;
  turn_id?: Maybe<Scalars['uuid']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
};

/** order by max() on columns of table "turn_scorings" */
export type TurnScoringsMaxOrderBy = {
  card_id?: Maybe<OrderBy>;
  created_at?: Maybe<OrderBy>;
  ended_at?: Maybe<OrderBy>;
  id?: Maybe<OrderBy>;
  score?: Maybe<OrderBy>;
  started_at?: Maybe<OrderBy>;
  status?: Maybe<OrderBy>;
  turn_id?: Maybe<OrderBy>;
  updated_at?: Maybe<OrderBy>;
};

/** aggregate min on columns */
export type TurnScoringsMinFields = {
  card_id?: Maybe<Scalars['uuid']>;
  created_at?: Maybe<Scalars['timestamptz']>;
  ended_at?: Maybe<Scalars['timestamptz']>;
  id?: Maybe<Scalars['uuid']>;
  score?: Maybe<Scalars['Int']>;
  started_at?: Maybe<Scalars['timestamptz']>;
  status?: Maybe<Scalars['String']>;
  turn_id?: Maybe<Scalars['uuid']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
};

/** order by min() on columns of table "turn_scorings" */
export type TurnScoringsMinOrderBy = {
  card_id?: Maybe<OrderBy>;
  created_at?: Maybe<OrderBy>;
  ended_at?: Maybe<OrderBy>;
  id?: Maybe<OrderBy>;
  score?: Maybe<OrderBy>;
  started_at?: Maybe<OrderBy>;
  status?: Maybe<OrderBy>;
  turn_id?: Maybe<OrderBy>;
  updated_at?: Maybe<OrderBy>;
};

/** response of any mutation on the table "turn_scorings" */
export type TurnScoringsMutationResponse = {
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int'];
  /** data from the rows affected by the mutation */
  returning: Array<TurnScorings>;
};

/** on_conflict condition type for table "turn_scorings" */
export type TurnScoringsOnConflict = {
  constraint: TurnScoringsConstraint;
  update_columns?: Array<TurnScoringsUpdateColumn>;
  where?: Maybe<TurnScoringsBoolExp>;
};

/** Ordering options when selecting data from "turn_scorings". */
export type TurnScoringsOrderBy = {
  card_id?: Maybe<OrderBy>;
  created_at?: Maybe<OrderBy>;
  ended_at?: Maybe<OrderBy>;
  id?: Maybe<OrderBy>;
  score?: Maybe<OrderBy>;
  started_at?: Maybe<OrderBy>;
  status?: Maybe<OrderBy>;
  turn?: Maybe<TurnsOrderBy>;
  turn_id?: Maybe<OrderBy>;
  updated_at?: Maybe<OrderBy>;
};

/** primary key columns input for table: turn_scorings */
export type TurnScoringsPkColumnsInput = {
  id: Scalars['uuid'];
};

/** select columns of table "turn_scorings" */
export enum TurnScoringsSelectColumn {
  /** column name */
  CardId = 'card_id',
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  EndedAt = 'ended_at',
  /** column name */
  Id = 'id',
  /** column name */
  Score = 'score',
  /** column name */
  StartedAt = 'started_at',
  /** column name */
  Status = 'status',
  /** column name */
  TurnId = 'turn_id',
  /** column name */
  UpdatedAt = 'updated_at'
}

/** input type for updating data in table "turn_scorings" */
export type TurnScoringsSetInput = {
  card_id?: Maybe<Scalars['uuid']>;
  created_at?: Maybe<Scalars['timestamptz']>;
  ended_at?: Maybe<Scalars['timestamptz']>;
  id?: Maybe<Scalars['uuid']>;
  score?: Maybe<Scalars['Int']>;
  started_at?: Maybe<Scalars['timestamptz']>;
  status?: Maybe<Scalars['String']>;
  turn_id?: Maybe<Scalars['uuid']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
};

/** aggregate stddev on columns */
export type TurnScoringsStddevFields = {
  score?: Maybe<Scalars['Float']>;
};

/** order by stddev() on columns of table "turn_scorings" */
export type TurnScoringsStddevOrderBy = {
  score?: Maybe<OrderBy>;
};

/** aggregate stddev_pop on columns */
export type TurnScoringsStddevPopFields = {
  score?: Maybe<Scalars['Float']>;
};

/** order by stddev_pop() on columns of table "turn_scorings" */
export type TurnScoringsStddevPopOrderBy = {
  score?: Maybe<OrderBy>;
};

/** aggregate stddev_samp on columns */
export type TurnScoringsStddevSampFields = {
  score?: Maybe<Scalars['Float']>;
};

/** order by stddev_samp() on columns of table "turn_scorings" */
export type TurnScoringsStddevSampOrderBy = {
  score?: Maybe<OrderBy>;
};

/** Streaming cursor of the table "turn_scorings" */
export type TurnScoringsStreamCursorInput = {
  /** Stream column input with initial value */
  initial_value: TurnScoringsStreamCursorValueInput;
  /** cursor ordering */
  ordering?: Maybe<CursorOrdering>;
};

/** Initial value of the column from where the streaming should start */
export type TurnScoringsStreamCursorValueInput = {
  card_id?: Maybe<Scalars['uuid']>;
  created_at?: Maybe<Scalars['timestamptz']>;
  ended_at?: Maybe<Scalars['timestamptz']>;
  id?: Maybe<Scalars['uuid']>;
  score?: Maybe<Scalars['Int']>;
  started_at?: Maybe<Scalars['timestamptz']>;
  status?: Maybe<Scalars['String']>;
  turn_id?: Maybe<Scalars['uuid']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
};

/** aggregate sum on columns */
export type TurnScoringsSumFields = {
  score?: Maybe<Scalars['Int']>;
};

/** order by sum() on columns of table "turn_scorings" */
export type TurnScoringsSumOrderBy = {
  score?: Maybe<OrderBy>;
};

/** update columns of table "turn_scorings" */
export enum TurnScoringsUpdateColumn {
  /** column name */
  CardId = 'card_id',
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  EndedAt = 'ended_at',
  /** column name */
  Id = 'id',
  /** column name */
  Score = 'score',
  /** column name */
  StartedAt = 'started_at',
  /** column name */
  Status = 'status',
  /** column name */
  TurnId = 'turn_id',
  /** column name */
  UpdatedAt = 'updated_at'
}

export type TurnScoringsUpdates = {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: Maybe<TurnScoringsIncInput>;
  /** sets the columns of the filtered rows to the given values */
  _set?: Maybe<TurnScoringsSetInput>;
  /** filter the rows which have to be updated */
  where: TurnScoringsBoolExp;
};

/** aggregate var_pop on columns */
export type TurnScoringsVarPopFields = {
  score?: Maybe<Scalars['Float']>;
};

/** order by var_pop() on columns of table "turn_scorings" */
export type TurnScoringsVarPopOrderBy = {
  score?: Maybe<OrderBy>;
};

/** aggregate var_samp on columns */
export type TurnScoringsVarSampFields = {
  score?: Maybe<Scalars['Float']>;
};

/** order by var_samp() on columns of table "turn_scorings" */
export type TurnScoringsVarSampOrderBy = {
  score?: Maybe<OrderBy>;
};

/** aggregate variance on columns */
export type TurnScoringsVarianceFields = {
  score?: Maybe<Scalars['Float']>;
};

/** order by variance() on columns of table "turn_scorings" */
export type TurnScoringsVarianceOrderBy = {
  score?: Maybe<OrderBy>;
};

/** columns and relationships of "turns" */
export type Turns = {
  completed_card_ids: Scalars['jsonb'];
  created_at: Scalars['timestamptz'];
  ended_at?: Maybe<Scalars['timestamptz']>;
  /** An object relationship */
  game: Games;
  game_id: Scalars['uuid'];
  id: Scalars['uuid'];
  /** An object relationship */
  player: Players;
  player_id: Scalars['uuid'];
  review_started_at?: Maybe<Scalars['timestamptz']>;
  round_id?: Maybe<Scalars['uuid']>;
  /** An array relationship */
  scorings: Array<TurnScorings>;
  /** An aggregate relationship */
  scorings_aggregate: TurnScoringsAggregate;
  seconds_per_turn_override?: Maybe<Scalars['Int']>;
  sequential_id: Scalars['Int'];
  started_at?: Maybe<Scalars['timestamptz']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
};


/** columns and relationships of "turns" */
export type TurnsCompletedCardIdsArgs = {
  path?: Maybe<Scalars['String']>;
};


/** columns and relationships of "turns" */
export type TurnsScoringsArgs = {
  distinct_on?: Maybe<Array<TurnScoringsSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<TurnScoringsOrderBy>>;
  where?: Maybe<TurnScoringsBoolExp>;
};


/** columns and relationships of "turns" */
export type TurnsScoringsAggregateArgs = {
  distinct_on?: Maybe<Array<TurnScoringsSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<TurnScoringsOrderBy>>;
  where?: Maybe<TurnScoringsBoolExp>;
};

/** aggregated selection of "turns" */
export type TurnsAggregate = {
  aggregate?: Maybe<TurnsAggregateFields>;
  nodes: Array<Turns>;
};

export type TurnsAggregateBoolExp = {
  count?: Maybe<TurnsAggregateBoolExpCount>;
};

export type TurnsAggregateBoolExpCount = {
  arguments?: Maybe<Array<TurnsSelectColumn>>;
  distinct?: Maybe<Scalars['Boolean']>;
  filter?: Maybe<TurnsBoolExp>;
  predicate: IntComparisonExp;
};

/** aggregate fields of "turns" */
export type TurnsAggregateFields = {
  avg?: Maybe<TurnsAvgFields>;
  count: Scalars['Int'];
  max?: Maybe<TurnsMaxFields>;
  min?: Maybe<TurnsMinFields>;
  stddev?: Maybe<TurnsStddevFields>;
  stddev_pop?: Maybe<TurnsStddevPopFields>;
  stddev_samp?: Maybe<TurnsStddevSampFields>;
  sum?: Maybe<TurnsSumFields>;
  var_pop?: Maybe<TurnsVarPopFields>;
  var_samp?: Maybe<TurnsVarSampFields>;
  variance?: Maybe<TurnsVarianceFields>;
};


/** aggregate fields of "turns" */
export type TurnsAggregateFieldsCountArgs = {
  columns?: Maybe<Array<TurnsSelectColumn>>;
  distinct?: Maybe<Scalars['Boolean']>;
};

/** order by aggregate values of table "turns" */
export type TurnsAggregateOrderBy = {
  avg?: Maybe<TurnsAvgOrderBy>;
  count?: Maybe<OrderBy>;
  max?: Maybe<TurnsMaxOrderBy>;
  min?: Maybe<TurnsMinOrderBy>;
  stddev?: Maybe<TurnsStddevOrderBy>;
  stddev_pop?: Maybe<TurnsStddevPopOrderBy>;
  stddev_samp?: Maybe<TurnsStddevSampOrderBy>;
  sum?: Maybe<TurnsSumOrderBy>;
  var_pop?: Maybe<TurnsVarPopOrderBy>;
  var_samp?: Maybe<TurnsVarSampOrderBy>;
  variance?: Maybe<TurnsVarianceOrderBy>;
};

/** append existing jsonb value of filtered columns with new jsonb value */
export type TurnsAppendInput = {
  completed_card_ids?: Maybe<Scalars['jsonb']>;
};

/** input type for inserting array relation for remote table "turns" */
export type TurnsArrRelInsertInput = {
  data: Array<TurnsInsertInput>;
  /** upsert condition */
  on_conflict?: Maybe<TurnsOnConflict>;
};

/** aggregate avg on columns */
export type TurnsAvgFields = {
  seconds_per_turn_override?: Maybe<Scalars['Float']>;
  sequential_id?: Maybe<Scalars['Float']>;
};

/** order by avg() on columns of table "turns" */
export type TurnsAvgOrderBy = {
  seconds_per_turn_override?: Maybe<OrderBy>;
  sequential_id?: Maybe<OrderBy>;
};

/** Boolean expression to filter rows from the table "turns". All fields are combined with a logical 'AND'. */
export type TurnsBoolExp = {
  _and?: Maybe<Array<TurnsBoolExp>>;
  _not?: Maybe<TurnsBoolExp>;
  _or?: Maybe<Array<TurnsBoolExp>>;
  completed_card_ids?: Maybe<JsonbComparisonExp>;
  created_at?: Maybe<TimestamptzComparisonExp>;
  ended_at?: Maybe<TimestamptzComparisonExp>;
  game?: Maybe<GamesBoolExp>;
  game_id?: Maybe<UuidComparisonExp>;
  id?: Maybe<UuidComparisonExp>;
  player?: Maybe<PlayersBoolExp>;
  player_id?: Maybe<UuidComparisonExp>;
  review_started_at?: Maybe<TimestamptzComparisonExp>;
  round_id?: Maybe<UuidComparisonExp>;
  scorings?: Maybe<TurnScoringsBoolExp>;
  scorings_aggregate?: Maybe<TurnScoringsAggregateBoolExp>;
  seconds_per_turn_override?: Maybe<IntComparisonExp>;
  sequential_id?: Maybe<IntComparisonExp>;
  started_at?: Maybe<TimestamptzComparisonExp>;
  updated_at?: Maybe<TimestamptzComparisonExp>;
};

/** unique or primary key constraints on table "turns" */
export enum TurnsConstraint {
  /** unique or primary key constraint on columns "id" */
  TurnsPkey = 'turns_pkey'
}

/** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
export type TurnsDeleteAtPathInput = {
  completed_card_ids?: Maybe<Array<Scalars['String']>>;
};

/** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
export type TurnsDeleteElemInput = {
  completed_card_ids?: Maybe<Scalars['Int']>;
};

/** delete key/value pair or string element. key/value pairs are matched based on their key value */
export type TurnsDeleteKeyInput = {
  completed_card_ids?: Maybe<Scalars['String']>;
};

/** input type for incrementing numeric columns in table "turns" */
export type TurnsIncInput = {
  seconds_per_turn_override?: Maybe<Scalars['Int']>;
  sequential_id?: Maybe<Scalars['Int']>;
};

/** input type for inserting data into table "turns" */
export type TurnsInsertInput = {
  completed_card_ids?: Maybe<Scalars['jsonb']>;
  created_at?: Maybe<Scalars['timestamptz']>;
  ended_at?: Maybe<Scalars['timestamptz']>;
  game?: Maybe<GamesObjRelInsertInput>;
  game_id?: Maybe<Scalars['uuid']>;
  id?: Maybe<Scalars['uuid']>;
  player?: Maybe<PlayersObjRelInsertInput>;
  player_id?: Maybe<Scalars['uuid']>;
  review_started_at?: Maybe<Scalars['timestamptz']>;
  round_id?: Maybe<Scalars['uuid']>;
  scorings?: Maybe<TurnScoringsArrRelInsertInput>;
  seconds_per_turn_override?: Maybe<Scalars['Int']>;
  sequential_id?: Maybe<Scalars['Int']>;
  started_at?: Maybe<Scalars['timestamptz']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
};

/** aggregate max on columns */
export type TurnsMaxFields = {
  created_at?: Maybe<Scalars['timestamptz']>;
  ended_at?: Maybe<Scalars['timestamptz']>;
  game_id?: Maybe<Scalars['uuid']>;
  id?: Maybe<Scalars['uuid']>;
  player_id?: Maybe<Scalars['uuid']>;
  review_started_at?: Maybe<Scalars['timestamptz']>;
  round_id?: Maybe<Scalars['uuid']>;
  seconds_per_turn_override?: Maybe<Scalars['Int']>;
  sequential_id?: Maybe<Scalars['Int']>;
  started_at?: Maybe<Scalars['timestamptz']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
};

/** order by max() on columns of table "turns" */
export type TurnsMaxOrderBy = {
  created_at?: Maybe<OrderBy>;
  ended_at?: Maybe<OrderBy>;
  game_id?: Maybe<OrderBy>;
  id?: Maybe<OrderBy>;
  player_id?: Maybe<OrderBy>;
  review_started_at?: Maybe<OrderBy>;
  round_id?: Maybe<OrderBy>;
  seconds_per_turn_override?: Maybe<OrderBy>;
  sequential_id?: Maybe<OrderBy>;
  started_at?: Maybe<OrderBy>;
  updated_at?: Maybe<OrderBy>;
};

/** aggregate min on columns */
export type TurnsMinFields = {
  created_at?: Maybe<Scalars['timestamptz']>;
  ended_at?: Maybe<Scalars['timestamptz']>;
  game_id?: Maybe<Scalars['uuid']>;
  id?: Maybe<Scalars['uuid']>;
  player_id?: Maybe<Scalars['uuid']>;
  review_started_at?: Maybe<Scalars['timestamptz']>;
  round_id?: Maybe<Scalars['uuid']>;
  seconds_per_turn_override?: Maybe<Scalars['Int']>;
  sequential_id?: Maybe<Scalars['Int']>;
  started_at?: Maybe<Scalars['timestamptz']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
};

/** order by min() on columns of table "turns" */
export type TurnsMinOrderBy = {
  created_at?: Maybe<OrderBy>;
  ended_at?: Maybe<OrderBy>;
  game_id?: Maybe<OrderBy>;
  id?: Maybe<OrderBy>;
  player_id?: Maybe<OrderBy>;
  review_started_at?: Maybe<OrderBy>;
  round_id?: Maybe<OrderBy>;
  seconds_per_turn_override?: Maybe<OrderBy>;
  sequential_id?: Maybe<OrderBy>;
  started_at?: Maybe<OrderBy>;
  updated_at?: Maybe<OrderBy>;
};

/** response of any mutation on the table "turns" */
export type TurnsMutationResponse = {
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int'];
  /** data from the rows affected by the mutation */
  returning: Array<Turns>;
};

/** input type for inserting object relation for remote table "turns" */
export type TurnsObjRelInsertInput = {
  data: TurnsInsertInput;
  /** upsert condition */
  on_conflict?: Maybe<TurnsOnConflict>;
};

/** on_conflict condition type for table "turns" */
export type TurnsOnConflict = {
  constraint: TurnsConstraint;
  update_columns?: Array<TurnsUpdateColumn>;
  where?: Maybe<TurnsBoolExp>;
};

/** Ordering options when selecting data from "turns". */
export type TurnsOrderBy = {
  completed_card_ids?: Maybe<OrderBy>;
  created_at?: Maybe<OrderBy>;
  ended_at?: Maybe<OrderBy>;
  game?: Maybe<GamesOrderBy>;
  game_id?: Maybe<OrderBy>;
  id?: Maybe<OrderBy>;
  player?: Maybe<PlayersOrderBy>;
  player_id?: Maybe<OrderBy>;
  review_started_at?: Maybe<OrderBy>;
  round_id?: Maybe<OrderBy>;
  scorings_aggregate?: Maybe<TurnScoringsAggregateOrderBy>;
  seconds_per_turn_override?: Maybe<OrderBy>;
  sequential_id?: Maybe<OrderBy>;
  started_at?: Maybe<OrderBy>;
  updated_at?: Maybe<OrderBy>;
};

/** primary key columns input for table: turns */
export type TurnsPkColumnsInput = {
  id: Scalars['uuid'];
};

/** prepend existing jsonb value of filtered columns with new jsonb value */
export type TurnsPrependInput = {
  completed_card_ids?: Maybe<Scalars['jsonb']>;
};

/** select columns of table "turns" */
export enum TurnsSelectColumn {
  /** column name */
  CompletedCardIds = 'completed_card_ids',
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  EndedAt = 'ended_at',
  /** column name */
  GameId = 'game_id',
  /** column name */
  Id = 'id',
  /** column name */
  PlayerId = 'player_id',
  /** column name */
  ReviewStartedAt = 'review_started_at',
  /** column name */
  RoundId = 'round_id',
  /** column name */
  SecondsPerTurnOverride = 'seconds_per_turn_override',
  /** column name */
  SequentialId = 'sequential_id',
  /** column name */
  StartedAt = 'started_at',
  /** column name */
  UpdatedAt = 'updated_at'
}

/** input type for updating data in table "turns" */
export type TurnsSetInput = {
  completed_card_ids?: Maybe<Scalars['jsonb']>;
  created_at?: Maybe<Scalars['timestamptz']>;
  ended_at?: Maybe<Scalars['timestamptz']>;
  game_id?: Maybe<Scalars['uuid']>;
  id?: Maybe<Scalars['uuid']>;
  player_id?: Maybe<Scalars['uuid']>;
  review_started_at?: Maybe<Scalars['timestamptz']>;
  round_id?: Maybe<Scalars['uuid']>;
  seconds_per_turn_override?: Maybe<Scalars['Int']>;
  sequential_id?: Maybe<Scalars['Int']>;
  started_at?: Maybe<Scalars['timestamptz']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
};

/** aggregate stddev on columns */
export type TurnsStddevFields = {
  seconds_per_turn_override?: Maybe<Scalars['Float']>;
  sequential_id?: Maybe<Scalars['Float']>;
};

/** order by stddev() on columns of table "turns" */
export type TurnsStddevOrderBy = {
  seconds_per_turn_override?: Maybe<OrderBy>;
  sequential_id?: Maybe<OrderBy>;
};

/** aggregate stddev_pop on columns */
export type TurnsStddevPopFields = {
  seconds_per_turn_override?: Maybe<Scalars['Float']>;
  sequential_id?: Maybe<Scalars['Float']>;
};

/** order by stddev_pop() on columns of table "turns" */
export type TurnsStddevPopOrderBy = {
  seconds_per_turn_override?: Maybe<OrderBy>;
  sequential_id?: Maybe<OrderBy>;
};

/** aggregate stddev_samp on columns */
export type TurnsStddevSampFields = {
  seconds_per_turn_override?: Maybe<Scalars['Float']>;
  sequential_id?: Maybe<Scalars['Float']>;
};

/** order by stddev_samp() on columns of table "turns" */
export type TurnsStddevSampOrderBy = {
  seconds_per_turn_override?: Maybe<OrderBy>;
  sequential_id?: Maybe<OrderBy>;
};

/** Streaming cursor of the table "turns" */
export type TurnsStreamCursorInput = {
  /** Stream column input with initial value */
  initial_value: TurnsStreamCursorValueInput;
  /** cursor ordering */
  ordering?: Maybe<CursorOrdering>;
};

/** Initial value of the column from where the streaming should start */
export type TurnsStreamCursorValueInput = {
  completed_card_ids?: Maybe<Scalars['jsonb']>;
  created_at?: Maybe<Scalars['timestamptz']>;
  ended_at?: Maybe<Scalars['timestamptz']>;
  game_id?: Maybe<Scalars['uuid']>;
  id?: Maybe<Scalars['uuid']>;
  player_id?: Maybe<Scalars['uuid']>;
  review_started_at?: Maybe<Scalars['timestamptz']>;
  round_id?: Maybe<Scalars['uuid']>;
  seconds_per_turn_override?: Maybe<Scalars['Int']>;
  sequential_id?: Maybe<Scalars['Int']>;
  started_at?: Maybe<Scalars['timestamptz']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
};

/** aggregate sum on columns */
export type TurnsSumFields = {
  seconds_per_turn_override?: Maybe<Scalars['Int']>;
  sequential_id?: Maybe<Scalars['Int']>;
};

/** order by sum() on columns of table "turns" */
export type TurnsSumOrderBy = {
  seconds_per_turn_override?: Maybe<OrderBy>;
  sequential_id?: Maybe<OrderBy>;
};

/** update columns of table "turns" */
export enum TurnsUpdateColumn {
  /** column name */
  CompletedCardIds = 'completed_card_ids',
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  EndedAt = 'ended_at',
  /** column name */
  GameId = 'game_id',
  /** column name */
  Id = 'id',
  /** column name */
  PlayerId = 'player_id',
  /** column name */
  ReviewStartedAt = 'review_started_at',
  /** column name */
  RoundId = 'round_id',
  /** column name */
  SecondsPerTurnOverride = 'seconds_per_turn_override',
  /** column name */
  SequentialId = 'sequential_id',
  /** column name */
  StartedAt = 'started_at',
  /** column name */
  UpdatedAt = 'updated_at'
}

export type TurnsUpdates = {
  /** append existing jsonb value of filtered columns with new jsonb value */
  _append?: Maybe<TurnsAppendInput>;
  /** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
  _delete_at_path?: Maybe<TurnsDeleteAtPathInput>;
  /** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
  _delete_elem?: Maybe<TurnsDeleteElemInput>;
  /** delete key/value pair or string element. key/value pairs are matched based on their key value */
  _delete_key?: Maybe<TurnsDeleteKeyInput>;
  /** increments the numeric columns with given value of the filtered values */
  _inc?: Maybe<TurnsIncInput>;
  /** prepend existing jsonb value of filtered columns with new jsonb value */
  _prepend?: Maybe<TurnsPrependInput>;
  /** sets the columns of the filtered rows to the given values */
  _set?: Maybe<TurnsSetInput>;
  /** filter the rows which have to be updated */
  where: TurnsBoolExp;
};

/** aggregate var_pop on columns */
export type TurnsVarPopFields = {
  seconds_per_turn_override?: Maybe<Scalars['Float']>;
  sequential_id?: Maybe<Scalars['Float']>;
};

/** order by var_pop() on columns of table "turns" */
export type TurnsVarPopOrderBy = {
  seconds_per_turn_override?: Maybe<OrderBy>;
  sequential_id?: Maybe<OrderBy>;
};

/** aggregate var_samp on columns */
export type TurnsVarSampFields = {
  seconds_per_turn_override?: Maybe<Scalars['Float']>;
  sequential_id?: Maybe<Scalars['Float']>;
};

/** order by var_samp() on columns of table "turns" */
export type TurnsVarSampOrderBy = {
  seconds_per_turn_override?: Maybe<OrderBy>;
  sequential_id?: Maybe<OrderBy>;
};

/** aggregate variance on columns */
export type TurnsVarianceFields = {
  seconds_per_turn_override?: Maybe<Scalars['Float']>;
  sequential_id?: Maybe<Scalars['Float']>;
};

/** order by variance() on columns of table "turns" */
export type TurnsVarianceOrderBy = {
  seconds_per_turn_override?: Maybe<OrderBy>;
  sequential_id?: Maybe<OrderBy>;
};


/** Boolean expression to compare columns of type "uuid". All fields are combined with logical 'AND'. */
export type UuidComparisonExp = {
  _eq?: Maybe<Scalars['uuid']>;
  _gt?: Maybe<Scalars['uuid']>;
  _gte?: Maybe<Scalars['uuid']>;
  _in?: Maybe<Array<Scalars['uuid']>>;
  _is_null?: Maybe<Scalars['Boolean']>;
  _lt?: Maybe<Scalars['uuid']>;
  _lte?: Maybe<Scalars['uuid']>;
  _neq?: Maybe<Scalars['uuid']>;
  _nin?: Maybe<Array<Scalars['uuid']>>;
};

export type InsertPlayerForGameMutationVariables = Exact<{
  gameId: Scalars['uuid'];
  clientUuid: Scalars['uuid'];
}>;


export type InsertPlayerForGameMutation = { insert_players_one?: Maybe<(
    Pick<Players, 'id'>
    & { game: Pick<Games, 'host_id'> }
  )> };

export type LookupPlayerForGameQueryVariables = Exact<{
  gameId: Scalars['uuid'];
  clientUuid: Scalars['uuid'];
}>;


export type LookupPlayerForGameQuery = { players: Array<(
    Pick<Players, 'id'>
    & { game: Pick<Games, 'host_id'> }
  )> };

export type StartGameMutationVariables = Exact<{ [key: string]: never; }>;


export type StartGameMutation = { insert_games_one?: Maybe<Pick<Games, 'id'>> };

export type GameStateQueryVariables = Exact<{
  id: Scalars['uuid'];
}>;


export type GameStateQuery = { games_by_pk?: Maybe<Pick<Games, 'state'>> };

export type GameByIdQueryVariables = Exact<{
  id: Scalars['uuid'];
}>;


export type GameByIdQuery = { games_by_pk?: Maybe<Pick<Games, 'id' | 'join_code'>> };

export type BecomeHostMutationVariables = Exact<{
  gameId: Scalars['uuid'];
  playerId: Scalars['uuid'];
}>;


export type BecomeHostMutation = { update_games_by_pk?: Maybe<Pick<Games, 'id'>> };

export type GameForAiCardsQueryVariables = Exact<{
  id: Scalars['uuid'];
}>;


export type GameForAiCardsQuery = { games_by_pk?: Maybe<(
    Pick<Games, 'id' | 'host_id' | 'state' | 'num_ai_cards' | 'starting_letter'>
    & { cards: Array<Pick<Cards, 'word' | 'is_ai'>> }
  )> };

export type InsertAiCardsMutationVariables = Exact<{
  cards: Array<CardsInsertInput>;
}>;


export type InsertAiCardsMutation = { insert_cards?: Maybe<Pick<CardsMutationResponse, 'affected_rows'>> };

export type AiCardRatingsQueryVariables = Exact<{ [key: string]: never; }>;


export type AiCardRatingsQuery = { ai_card_ratings: Array<Pick<AiCardRatings, 'word' | 'stars'>> };


export const InsertPlayerForGameDocument = gql`
    mutation InsertPlayerForGame($gameId: uuid!, $clientUuid: uuid!) {
  insert_players_one(object: {game_id: $gameId, client_uuid: $clientUuid}) {
    id
    game {
      host_id
    }
  }
}
    `;
export const LookupPlayerForGameDocument = gql`
    query LookupPlayerForGame($gameId: uuid!, $clientUuid: uuid!) {
  players(where: {game_id: {_eq: $gameId}, client_uuid: {_eq: $clientUuid}}) {
    id
    game {
      host_id
    }
  }
}
    `;
export const StartGameDocument = gql`
    mutation StartGame {
  insert_games_one(object: {}) {
    id
  }
}
    `;
export const GameStateDocument = gql`
    query GameState($id: uuid!) {
  games_by_pk(id: $id) {
    state
  }
}
    `;
export const GameByIdDocument = gql`
    query GameById($id: uuid!) {
  games_by_pk(id: $id) {
    id
    join_code
  }
}
    `;
export const BecomeHostDocument = gql`
    mutation BecomeHost($gameId: uuid!, $playerId: uuid!) {
  update_games_by_pk(pk_columns: {id: $gameId}, _set: {host_id: $playerId}) {
    id
  }
}
    `;
export const GameForAiCardsDocument = gql`
    query GameForAiCards($id: uuid!) {
  games_by_pk(id: $id) {
    id
    host_id
    state
    num_ai_cards
    starting_letter
    cards {
      word
      is_ai
    }
  }
}
    `;
export const InsertAiCardsDocument = gql`
    mutation InsertAiCards($cards: [cards_insert_input!]!) {
  insert_cards(objects: $cards) {
    affected_rows
  }
}
    `;
export const AiCardRatingsDocument = gql`
    query AiCardRatings {
  ai_card_ratings(order_by: {updated_at: desc}, limit: 1000) {
    word
    stars
  }
}
    `;

export type SdkFunctionWrapper = <T>(action: () => Promise<T>) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = sdkFunction => sdkFunction();
export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    InsertPlayerForGame(variables: InsertPlayerForGameMutationVariables): Promise<{ data?: InsertPlayerForGameMutation | undefined; extensions?: any; headers: Headers; status: number; errors?: GraphQLError[] | undefined; }> {
        return withWrapper(() => client.rawRequest<InsertPlayerForGameMutation>(print(InsertPlayerForGameDocument), variables));
    },
    LookupPlayerForGame(variables: LookupPlayerForGameQueryVariables): Promise<{ data?: LookupPlayerForGameQuery | undefined; extensions?: any; headers: Headers; status: number; errors?: GraphQLError[] | undefined; }> {
        return withWrapper(() => client.rawRequest<LookupPlayerForGameQuery>(print(LookupPlayerForGameDocument), variables));
    },
    StartGame(variables?: StartGameMutationVariables): Promise<{ data?: StartGameMutation | undefined; extensions?: any; headers: Headers; status: number; errors?: GraphQLError[] | undefined; }> {
        return withWrapper(() => client.rawRequest<StartGameMutation>(print(StartGameDocument), variables));
    },
    GameState(variables: GameStateQueryVariables): Promise<{ data?: GameStateQuery | undefined; extensions?: any; headers: Headers; status: number; errors?: GraphQLError[] | undefined; }> {
        return withWrapper(() => client.rawRequest<GameStateQuery>(print(GameStateDocument), variables));
    },
    GameById(variables: GameByIdQueryVariables): Promise<{ data?: GameByIdQuery | undefined; extensions?: any; headers: Headers; status: number; errors?: GraphQLError[] | undefined; }> {
        return withWrapper(() => client.rawRequest<GameByIdQuery>(print(GameByIdDocument), variables));
    },
    BecomeHost(variables: BecomeHostMutationVariables): Promise<{ data?: BecomeHostMutation | undefined; extensions?: any; headers: Headers; status: number; errors?: GraphQLError[] | undefined; }> {
        return withWrapper(() => client.rawRequest<BecomeHostMutation>(print(BecomeHostDocument), variables));
    },
    GameForAiCards(variables: GameForAiCardsQueryVariables): Promise<{ data?: GameForAiCardsQuery | undefined; extensions?: any; headers: Headers; status: number; errors?: GraphQLError[] | undefined; }> {
        return withWrapper(() => client.rawRequest<GameForAiCardsQuery>(print(GameForAiCardsDocument), variables));
    },
    InsertAiCards(variables: InsertAiCardsMutationVariables): Promise<{ data?: InsertAiCardsMutation | undefined; extensions?: any; headers: Headers; status: number; errors?: GraphQLError[] | undefined; }> {
        return withWrapper(() => client.rawRequest<InsertAiCardsMutation>(print(InsertAiCardsDocument), variables));
    },
    AiCardRatings(variables?: AiCardRatingsQueryVariables): Promise<{ data?: AiCardRatingsQuery | undefined; extensions?: any; headers: Headers; status: number; errors?: GraphQLError[] | undefined; }> {
        return withWrapper(() => client.rawRequest<AiCardRatingsQuery>(print(AiCardRatingsDocument), variables));
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;