import gql from 'graphql-tag';
import * as ApolloReactCommon from '@apollo/react-common';
import * as ApolloReactHooks from '@apollo/react-hooks';
export type Maybe<T> = T | null;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: string;
  String: string;
  Boolean: boolean;
  Int: number;
  Float: number;
  timestamptz: any;
  uuid: any;
  jsonb: any;
  smallint: any;
};

export type AddAiCardsOutput = {
  added: Scalars['Int'];
  source: Scalars['String'];
};

export type AiCardRatings = {
  card?: Maybe<Cards>;
  card_id?: Maybe<Scalars['uuid']>;
  created_at: Scalars['timestamptz'];
  id: Scalars['uuid'];
  stars: Scalars['smallint'];
  updated_at: Scalars['timestamptz'];
  word: Scalars['String'];
};

export type AiCardRatingsAggregate = {
  aggregate?: Maybe<AiCardRatingsAggregateFields>;
  nodes: Array<AiCardRatings>;
};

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


export type AiCardRatingsAggregateFieldsCountArgs = {
  columns?: Maybe<Array<AiCardRatingsSelectColumn>>;
  distinct?: Maybe<Scalars['Boolean']>;
};

export type AiCardRatingsAvgFields = {
  stars?: Maybe<Scalars['Float']>;
};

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

export enum AiCardRatingsConstraint {
  AiCardRatingsCardIdKey = 'ai_card_ratings_card_id_key',
  AiCardRatingsPkey = 'ai_card_ratings_pkey'
}

export type AiCardRatingsIncInput = {
  stars?: Maybe<Scalars['smallint']>;
};

export type AiCardRatingsInsertInput = {
  card?: Maybe<CardsObjRelInsertInput>;
  card_id?: Maybe<Scalars['uuid']>;
  created_at?: Maybe<Scalars['timestamptz']>;
  id?: Maybe<Scalars['uuid']>;
  stars?: Maybe<Scalars['smallint']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  word?: Maybe<Scalars['String']>;
};

export type AiCardRatingsMaxFields = {
  card_id?: Maybe<Scalars['uuid']>;
  created_at?: Maybe<Scalars['timestamptz']>;
  id?: Maybe<Scalars['uuid']>;
  stars?: Maybe<Scalars['smallint']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  word?: Maybe<Scalars['String']>;
};

export type AiCardRatingsMinFields = {
  card_id?: Maybe<Scalars['uuid']>;
  created_at?: Maybe<Scalars['timestamptz']>;
  id?: Maybe<Scalars['uuid']>;
  stars?: Maybe<Scalars['smallint']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  word?: Maybe<Scalars['String']>;
};

export type AiCardRatingsMutationResponse = {
  affected_rows: Scalars['Int'];
  returning: Array<AiCardRatings>;
};

export type AiCardRatingsOnConflict = {
  constraint: AiCardRatingsConstraint;
  update_columns: Array<AiCardRatingsUpdateColumn>;
  where?: Maybe<AiCardRatingsBoolExp>;
};

export type AiCardRatingsOrderBy = {
  card?: Maybe<CardsOrderBy>;
  card_id?: Maybe<OrderBy>;
  created_at?: Maybe<OrderBy>;
  id?: Maybe<OrderBy>;
  stars?: Maybe<OrderBy>;
  updated_at?: Maybe<OrderBy>;
  word?: Maybe<OrderBy>;
};

export type AiCardRatingsPkColumnsInput = {
  id: Scalars['uuid'];
};

export enum AiCardRatingsSelectColumn {
  CardId = 'card_id',
  CreatedAt = 'created_at',
  Id = 'id',
  Stars = 'stars',
  UpdatedAt = 'updated_at',
  Word = 'word'
}

export type AiCardRatingsSetInput = {
  card_id?: Maybe<Scalars['uuid']>;
  created_at?: Maybe<Scalars['timestamptz']>;
  id?: Maybe<Scalars['uuid']>;
  stars?: Maybe<Scalars['smallint']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  word?: Maybe<Scalars['String']>;
};

export type AiCardRatingsStddevFields = {
  stars?: Maybe<Scalars['Float']>;
};

export type AiCardRatingsStddevPopFields = {
  stars?: Maybe<Scalars['Float']>;
};

export type AiCardRatingsStddevSampFields = {
  stars?: Maybe<Scalars['Float']>;
};

export type AiCardRatingsStreamCursorInput = {
  initial_value: AiCardRatingsStreamCursorValueInput;
  ordering?: Maybe<CursorOrdering>;
};

export type AiCardRatingsStreamCursorValueInput = {
  card_id?: Maybe<Scalars['uuid']>;
  created_at?: Maybe<Scalars['timestamptz']>;
  id?: Maybe<Scalars['uuid']>;
  stars?: Maybe<Scalars['smallint']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  word?: Maybe<Scalars['String']>;
};

export type AiCardRatingsSumFields = {
  stars?: Maybe<Scalars['smallint']>;
};

export enum AiCardRatingsUpdateColumn {
  CardId = 'card_id',
  CreatedAt = 'created_at',
  Id = 'id',
  Stars = 'stars',
  UpdatedAt = 'updated_at',
  Word = 'word'
}

export type AiCardRatingsUpdates = {
  _inc?: Maybe<AiCardRatingsIncInput>;
  _set?: Maybe<AiCardRatingsSetInput>;
  where: AiCardRatingsBoolExp;
};

export type AiCardRatingsVarPopFields = {
  stars?: Maybe<Scalars['Float']>;
};

export type AiCardRatingsVarSampFields = {
  stars?: Maybe<Scalars['Float']>;
};

export type AiCardRatingsVarianceFields = {
  stars?: Maybe<Scalars['Float']>;
};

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

export type Cards = {
  created_at: Scalars['timestamptz'];
  game: Games;
  game_id: Scalars['uuid'];
  id: Scalars['uuid'];
  is_ai: Scalars['Boolean'];
  is_allowed?: Maybe<Scalars['Boolean']>;
  player_id?: Maybe<Scalars['uuid']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  word: Scalars['String'];
};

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

export type CardsAggregateFields = {
  count: Scalars['Int'];
  max?: Maybe<CardsMaxFields>;
  min?: Maybe<CardsMinFields>;
};


export type CardsAggregateFieldsCountArgs = {
  columns?: Maybe<Array<CardsSelectColumn>>;
  distinct?: Maybe<Scalars['Boolean']>;
};

export type CardsAggregateOrderBy = {
  count?: Maybe<OrderBy>;
  max?: Maybe<CardsMaxOrderBy>;
  min?: Maybe<CardsMinOrderBy>;
};

export type CardsArrRelInsertInput = {
  data: Array<CardsInsertInput>;
  on_conflict?: Maybe<CardsOnConflict>;
};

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

export enum CardsConstraint {
  CardsPkey = 'cards_pkey'
}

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

export type CardsMaxFields = {
  created_at?: Maybe<Scalars['timestamptz']>;
  game_id?: Maybe<Scalars['uuid']>;
  id?: Maybe<Scalars['uuid']>;
  player_id?: Maybe<Scalars['uuid']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  word?: Maybe<Scalars['String']>;
};

export type CardsMaxOrderBy = {
  created_at?: Maybe<OrderBy>;
  game_id?: Maybe<OrderBy>;
  id?: Maybe<OrderBy>;
  player_id?: Maybe<OrderBy>;
  updated_at?: Maybe<OrderBy>;
  word?: Maybe<OrderBy>;
};

export type CardsMinFields = {
  created_at?: Maybe<Scalars['timestamptz']>;
  game_id?: Maybe<Scalars['uuid']>;
  id?: Maybe<Scalars['uuid']>;
  player_id?: Maybe<Scalars['uuid']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  word?: Maybe<Scalars['String']>;
};

export type CardsMinOrderBy = {
  created_at?: Maybe<OrderBy>;
  game_id?: Maybe<OrderBy>;
  id?: Maybe<OrderBy>;
  player_id?: Maybe<OrderBy>;
  updated_at?: Maybe<OrderBy>;
  word?: Maybe<OrderBy>;
};

export type CardsMutationResponse = {
  affected_rows: Scalars['Int'];
  returning: Array<Cards>;
};

export type CardsObjRelInsertInput = {
  data: CardsInsertInput;
  on_conflict?: Maybe<CardsOnConflict>;
};

export type CardsOnConflict = {
  constraint: CardsConstraint;
  update_columns: Array<CardsUpdateColumn>;
  where?: Maybe<CardsBoolExp>;
};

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

export type CardsPkColumnsInput = {
  id: Scalars['uuid'];
};

export enum CardsSelectColumn {
  CreatedAt = 'created_at',
  GameId = 'game_id',
  Id = 'id',
  IsAi = 'is_ai',
  IsAllowed = 'is_allowed',
  PlayerId = 'player_id',
  UpdatedAt = 'updated_at',
  Word = 'word'
}

export enum CardsSelectColumnCardsAggregateBoolExpBoolAndArgumentsColumns {
  IsAi = 'is_ai',
  IsAllowed = 'is_allowed'
}

export enum CardsSelectColumnCardsAggregateBoolExpBoolOrArgumentsColumns {
  IsAi = 'is_ai',
  IsAllowed = 'is_allowed'
}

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

export type CardsStreamCursorInput = {
  initial_value: CardsStreamCursorValueInput;
  ordering?: Maybe<CursorOrdering>;
};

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

export enum CardsUpdateColumn {
  CreatedAt = 'created_at',
  GameId = 'game_id',
  Id = 'id',
  IsAi = 'is_ai',
  IsAllowed = 'is_allowed',
  PlayerId = 'player_id',
  UpdatedAt = 'updated_at',
  Word = 'word'
}

export type CardsUpdates = {
  _set?: Maybe<CardsSetInput>;
  where: CardsBoolExp;
};

export enum CursorOrdering {
  Asc = 'ASC',
  Desc = 'DESC'
}

export type GameCardPlayStyle = {
  value: Scalars['String'];
};

export type GameCardPlayStyleAggregate = {
  aggregate?: Maybe<GameCardPlayStyleAggregateFields>;
  nodes: Array<GameCardPlayStyle>;
};

export type GameCardPlayStyleAggregateFields = {
  count: Scalars['Int'];
  max?: Maybe<GameCardPlayStyleMaxFields>;
  min?: Maybe<GameCardPlayStyleMinFields>;
};


export type GameCardPlayStyleAggregateFieldsCountArgs = {
  columns?: Maybe<Array<GameCardPlayStyleSelectColumn>>;
  distinct?: Maybe<Scalars['Boolean']>;
};

export type GameCardPlayStyleBoolExp = {
  _and?: Maybe<Array<GameCardPlayStyleBoolExp>>;
  _not?: Maybe<GameCardPlayStyleBoolExp>;
  _or?: Maybe<Array<GameCardPlayStyleBoolExp>>;
  value?: Maybe<StringComparisonExp>;
};

export enum GameCardPlayStyleConstraint {
  GameCardPlayStylePkey = 'game_card_play_style_pkey'
}

export enum GameCardPlayStyleEnum {
  HostProvidesWords = 'host_provides_words',
  PackWords = 'pack_words',
  PlayersSubmitWords = 'players_submit_words'
}

export type GameCardPlayStyleEnumComparisonExp = {
  _eq?: Maybe<GameCardPlayStyleEnum>;
  _in?: Maybe<Array<GameCardPlayStyleEnum>>;
  _is_null?: Maybe<Scalars['Boolean']>;
  _neq?: Maybe<GameCardPlayStyleEnum>;
  _nin?: Maybe<Array<GameCardPlayStyleEnum>>;
};

export type GameCardPlayStyleInsertInput = {
  value?: Maybe<Scalars['String']>;
};

export type GameCardPlayStyleMaxFields = {
  value?: Maybe<Scalars['String']>;
};

export type GameCardPlayStyleMinFields = {
  value?: Maybe<Scalars['String']>;
};

export type GameCardPlayStyleMutationResponse = {
  affected_rows: Scalars['Int'];
  returning: Array<GameCardPlayStyle>;
};

export type GameCardPlayStyleOnConflict = {
  constraint: GameCardPlayStyleConstraint;
  update_columns: Array<GameCardPlayStyleUpdateColumn>;
  where?: Maybe<GameCardPlayStyleBoolExp>;
};

export type GameCardPlayStyleOrderBy = {
  value?: Maybe<OrderBy>;
};

export type GameCardPlayStylePkColumnsInput = {
  value: Scalars['String'];
};

export enum GameCardPlayStyleSelectColumn {
  Value = 'value'
}

export type GameCardPlayStyleSetInput = {
  value?: Maybe<Scalars['String']>;
};

export type GameCardPlayStyleStreamCursorInput = {
  initial_value: GameCardPlayStyleStreamCursorValueInput;
  ordering?: Maybe<CursorOrdering>;
};

export type GameCardPlayStyleStreamCursorValueInput = {
  value?: Maybe<Scalars['String']>;
};

export enum GameCardPlayStyleUpdateColumn {
  Value = 'value'
}

export type GameCardPlayStyleUpdates = {
  _set?: Maybe<GameCardPlayStyleSetInput>;
  where: GameCardPlayStyleBoolExp;
};

export type GameState = {
  value: Scalars['String'];
};

export type GameStateAggregate = {
  aggregate?: Maybe<GameStateAggregateFields>;
  nodes: Array<GameState>;
};

export type GameStateAggregateFields = {
  count: Scalars['Int'];
  max?: Maybe<GameStateMaxFields>;
  min?: Maybe<GameStateMinFields>;
};


export type GameStateAggregateFieldsCountArgs = {
  columns?: Maybe<Array<GameStateSelectColumn>>;
  distinct?: Maybe<Scalars['Boolean']>;
};

export type GameStateBoolExp = {
  _and?: Maybe<Array<GameStateBoolExp>>;
  _not?: Maybe<GameStateBoolExp>;
  _or?: Maybe<Array<GameStateBoolExp>>;
  value?: Maybe<StringComparisonExp>;
};

export enum GameStateConstraint {
  GameStatePkey = 'game_state_pkey'
}

export enum GameStateEnum {
  ActivePlay = 'active_play',
  CardSubmission = 'card_submission',
  Ended = 'ended',
  Lobby = 'lobby',
  TeamAssignment = 'team_assignment'
}

export type GameStateEnumComparisonExp = {
  _eq?: Maybe<GameStateEnum>;
  _in?: Maybe<Array<GameStateEnum>>;
  _is_null?: Maybe<Scalars['Boolean']>;
  _neq?: Maybe<GameStateEnum>;
  _nin?: Maybe<Array<GameStateEnum>>;
};

export type GameStateInsertInput = {
  value?: Maybe<Scalars['String']>;
};

export type GameStateMaxFields = {
  value?: Maybe<Scalars['String']>;
};

export type GameStateMinFields = {
  value?: Maybe<Scalars['String']>;
};

export type GameStateMutationResponse = {
  affected_rows: Scalars['Int'];
  returning: Array<GameState>;
};

export type GameStateOnConflict = {
  constraint: GameStateConstraint;
  update_columns: Array<GameStateUpdateColumn>;
  where?: Maybe<GameStateBoolExp>;
};

export type GameStateOrderBy = {
  value?: Maybe<OrderBy>;
};

export type GameStatePkColumnsInput = {
  value: Scalars['String'];
};

export enum GameStateSelectColumn {
  Value = 'value'
}

export type GameStateSetInput = {
  value?: Maybe<Scalars['String']>;
};

export type GameStateStreamCursorInput = {
  initial_value: GameStateStreamCursorValueInput;
  ordering?: Maybe<CursorOrdering>;
};

export type GameStateStreamCursorValueInput = {
  value?: Maybe<Scalars['String']>;
};

export enum GameStateUpdateColumn {
  Value = 'value'
}

export type GameStateUpdates = {
  _set?: Maybe<GameStateSetInput>;
  where: GameStateBoolExp;
};

export type Games = {
  allow_card_skips: Scalars['Boolean'];
  card_play_style: GameCardPlayStyleEnum;
  cards: Array<Cards>;
  cards_aggregate: CardsAggregate;
  created_at: Scalars['timestamptz'];
  host?: Maybe<Players>;
  host_id?: Maybe<Scalars['uuid']>;
  id: Scalars['uuid'];
  join_code?: Maybe<Scalars['String']>;
  num_ai_cards: Scalars['Int'];
  num_entries_per_player?: Maybe<Scalars['Int']>;
  players: Array<Players>;
  players_aggregate: PlayersAggregate;
  rounds: Array<Rounds>;
  rounds_aggregate: RoundsAggregate;
  screen_cards: Scalars['Boolean'];
  seconds_per_turn?: Maybe<Scalars['Int']>;
  starting_letter?: Maybe<Scalars['String']>;
  state: GameStateEnum;
  turns: Array<Turns>;
  turns_aggregate: TurnsAggregate;
  updated_at?: Maybe<Scalars['timestamptz']>;
};


export type GamesCardsArgs = {
  distinct_on?: Maybe<Array<CardsSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<CardsOrderBy>>;
  where?: Maybe<CardsBoolExp>;
};


export type GamesCardsAggregateArgs = {
  distinct_on?: Maybe<Array<CardsSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<CardsOrderBy>>;
  where?: Maybe<CardsBoolExp>;
};


export type GamesPlayersArgs = {
  distinct_on?: Maybe<Array<PlayersSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<PlayersOrderBy>>;
  where?: Maybe<PlayersBoolExp>;
};


export type GamesPlayersAggregateArgs = {
  distinct_on?: Maybe<Array<PlayersSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<PlayersOrderBy>>;
  where?: Maybe<PlayersBoolExp>;
};


export type GamesRoundsArgs = {
  distinct_on?: Maybe<Array<RoundsSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<RoundsOrderBy>>;
  where?: Maybe<RoundsBoolExp>;
};


export type GamesRoundsAggregateArgs = {
  distinct_on?: Maybe<Array<RoundsSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<RoundsOrderBy>>;
  where?: Maybe<RoundsBoolExp>;
};


export type GamesTurnsArgs = {
  distinct_on?: Maybe<Array<TurnsSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<TurnsOrderBy>>;
  where?: Maybe<TurnsBoolExp>;
};


export type GamesTurnsAggregateArgs = {
  distinct_on?: Maybe<Array<TurnsSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<TurnsOrderBy>>;
  where?: Maybe<TurnsBoolExp>;
};

export type GamesAggregate = {
  aggregate?: Maybe<GamesAggregateFields>;
  nodes: Array<Games>;
};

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


export type GamesAggregateFieldsCountArgs = {
  columns?: Maybe<Array<GamesSelectColumn>>;
  distinct?: Maybe<Scalars['Boolean']>;
};

export type GamesAvgFields = {
  num_ai_cards?: Maybe<Scalars['Float']>;
  num_entries_per_player?: Maybe<Scalars['Float']>;
  seconds_per_turn?: Maybe<Scalars['Float']>;
};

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

export enum GamesConstraint {
  GamesJoinCodeIdx = 'games_join_code_idx',
  GamesJoinCodeKey = 'games_join_code_key',
  GamesPkey = 'games_pkey'
}

export type GamesIncInput = {
  num_ai_cards?: Maybe<Scalars['Int']>;
  num_entries_per_player?: Maybe<Scalars['Int']>;
  seconds_per_turn?: Maybe<Scalars['Int']>;
};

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

export type GamesMutationResponse = {
  affected_rows: Scalars['Int'];
  returning: Array<Games>;
};

export type GamesObjRelInsertInput = {
  data: GamesInsertInput;
  on_conflict?: Maybe<GamesOnConflict>;
};

export type GamesOnConflict = {
  constraint: GamesConstraint;
  update_columns: Array<GamesUpdateColumn>;
  where?: Maybe<GamesBoolExp>;
};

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

export type GamesPkColumnsInput = {
  id: Scalars['uuid'];
};

export enum GamesSelectColumn {
  AllowCardSkips = 'allow_card_skips',
  CardPlayStyle = 'card_play_style',
  CreatedAt = 'created_at',
  HostId = 'host_id',
  Id = 'id',
  JoinCode = 'join_code',
  NumAiCards = 'num_ai_cards',
  NumEntriesPerPlayer = 'num_entries_per_player',
  ScreenCards = 'screen_cards',
  SecondsPerTurn = 'seconds_per_turn',
  StartingLetter = 'starting_letter',
  State = 'state',
  UpdatedAt = 'updated_at'
}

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

export type GamesStddevFields = {
  num_ai_cards?: Maybe<Scalars['Float']>;
  num_entries_per_player?: Maybe<Scalars['Float']>;
  seconds_per_turn?: Maybe<Scalars['Float']>;
};

export type GamesStddevPopFields = {
  num_ai_cards?: Maybe<Scalars['Float']>;
  num_entries_per_player?: Maybe<Scalars['Float']>;
  seconds_per_turn?: Maybe<Scalars['Float']>;
};

export type GamesStddevSampFields = {
  num_ai_cards?: Maybe<Scalars['Float']>;
  num_entries_per_player?: Maybe<Scalars['Float']>;
  seconds_per_turn?: Maybe<Scalars['Float']>;
};

export type GamesStreamCursorInput = {
  initial_value: GamesStreamCursorValueInput;
  ordering?: Maybe<CursorOrdering>;
};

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

export type GamesSumFields = {
  num_ai_cards?: Maybe<Scalars['Int']>;
  num_entries_per_player?: Maybe<Scalars['Int']>;
  seconds_per_turn?: Maybe<Scalars['Int']>;
};

export enum GamesUpdateColumn {
  AllowCardSkips = 'allow_card_skips',
  CardPlayStyle = 'card_play_style',
  CreatedAt = 'created_at',
  HostId = 'host_id',
  Id = 'id',
  JoinCode = 'join_code',
  NumAiCards = 'num_ai_cards',
  NumEntriesPerPlayer = 'num_entries_per_player',
  ScreenCards = 'screen_cards',
  SecondsPerTurn = 'seconds_per_turn',
  StartingLetter = 'starting_letter',
  State = 'state',
  UpdatedAt = 'updated_at'
}

export type GamesUpdates = {
  _inc?: Maybe<GamesIncInput>;
  _set?: Maybe<GamesSetInput>;
  where: GamesBoolExp;
};

export type GamesVarPopFields = {
  num_ai_cards?: Maybe<Scalars['Float']>;
  num_entries_per_player?: Maybe<Scalars['Float']>;
  seconds_per_turn?: Maybe<Scalars['Float']>;
};

export type GamesVarSampFields = {
  num_ai_cards?: Maybe<Scalars['Float']>;
  num_entries_per_player?: Maybe<Scalars['Float']>;
  seconds_per_turn?: Maybe<Scalars['Float']>;
};

export type GamesVarianceFields = {
  num_ai_cards?: Maybe<Scalars['Float']>;
  num_entries_per_player?: Maybe<Scalars['Float']>;
  seconds_per_turn?: Maybe<Scalars['Float']>;
};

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

export type JoinGameOutput = {
  id: Scalars['String'];
  jwt_token: Scalars['String'];
};


export type JsonbCastExp = {
  String?: Maybe<StringComparisonExp>;
};

export type JsonbComparisonExp = {
  _cast?: Maybe<JsonbCastExp>;
  _contained_in?: Maybe<Scalars['jsonb']>;
  _contains?: Maybe<Scalars['jsonb']>;
  _eq?: Maybe<Scalars['jsonb']>;
  _gt?: Maybe<Scalars['jsonb']>;
  _gte?: Maybe<Scalars['jsonb']>;
  _has_key?: Maybe<Scalars['String']>;
  _has_keys_all?: Maybe<Array<Scalars['String']>>;
  _has_keys_any?: Maybe<Array<Scalars['String']>>;
  _in?: Maybe<Array<Scalars['jsonb']>>;
  _is_null?: Maybe<Scalars['Boolean']>;
  _jsonb_path_exists?: Maybe<Scalars['String']>;
  _jsonb_path_match?: Maybe<Scalars['String']>;
  _lt?: Maybe<Scalars['jsonb']>;
  _lte?: Maybe<Scalars['jsonb']>;
  _neq?: Maybe<Scalars['jsonb']>;
  _nin?: Maybe<Array<Scalars['jsonb']>>;
};

export type MutationRoot = {
  addAiCards?: Maybe<AddAiCardsOutput>;
  delete_ai_card_ratings?: Maybe<AiCardRatingsMutationResponse>;
  delete_ai_card_ratings_by_pk?: Maybe<AiCardRatings>;
  delete_cards?: Maybe<CardsMutationResponse>;
  delete_cards_by_pk?: Maybe<Cards>;
  delete_game_card_play_style?: Maybe<GameCardPlayStyleMutationResponse>;
  delete_game_card_play_style_by_pk?: Maybe<GameCardPlayStyle>;
  delete_game_state?: Maybe<GameStateMutationResponse>;
  delete_game_state_by_pk?: Maybe<GameState>;
  delete_games?: Maybe<GamesMutationResponse>;
  delete_games_by_pk?: Maybe<Games>;
  delete_player_phrases?: Maybe<PlayerPhrasesMutationResponse>;
  delete_player_phrases_by_pk?: Maybe<PlayerPhrases>;
  delete_players?: Maybe<PlayersMutationResponse>;
  delete_players_by_pk?: Maybe<Players>;
  delete_rounds?: Maybe<RoundsMutationResponse>;
  delete_rounds_by_pk?: Maybe<Rounds>;
  delete_turn_scorings?: Maybe<TurnScoringsMutationResponse>;
  delete_turn_scorings_by_pk?: Maybe<TurnScorings>;
  delete_turns?: Maybe<TurnsMutationResponse>;
  delete_turns_by_pk?: Maybe<Turns>;
  insert_ai_card_ratings?: Maybe<AiCardRatingsMutationResponse>;
  insert_ai_card_ratings_one?: Maybe<AiCardRatings>;
  insert_cards?: Maybe<CardsMutationResponse>;
  insert_cards_one?: Maybe<Cards>;
  insert_game_card_play_style?: Maybe<GameCardPlayStyleMutationResponse>;
  insert_game_card_play_style_one?: Maybe<GameCardPlayStyle>;
  insert_game_state?: Maybe<GameStateMutationResponse>;
  insert_game_state_one?: Maybe<GameState>;
  insert_games?: Maybe<GamesMutationResponse>;
  insert_games_one?: Maybe<Games>;
  insert_player_phrases?: Maybe<PlayerPhrasesMutationResponse>;
  insert_player_phrases_one?: Maybe<PlayerPhrases>;
  insert_players?: Maybe<PlayersMutationResponse>;
  insert_players_one?: Maybe<Players>;
  insert_rounds?: Maybe<RoundsMutationResponse>;
  insert_rounds_one?: Maybe<Rounds>;
  insert_turn_scorings?: Maybe<TurnScoringsMutationResponse>;
  insert_turn_scorings_one?: Maybe<TurnScorings>;
  insert_turns?: Maybe<TurnsMutationResponse>;
  insert_turns_one?: Maybe<Turns>;
  joinGame?: Maybe<JoinGameOutput>;
  newGame?: Maybe<NewGameOutput>;
  update_ai_card_ratings?: Maybe<AiCardRatingsMutationResponse>;
  update_ai_card_ratings_by_pk?: Maybe<AiCardRatings>;
  update_ai_card_ratings_many?: Maybe<Array<Maybe<AiCardRatingsMutationResponse>>>;
  update_cards?: Maybe<CardsMutationResponse>;
  update_cards_by_pk?: Maybe<Cards>;
  update_cards_many?: Maybe<Array<Maybe<CardsMutationResponse>>>;
  update_game_card_play_style?: Maybe<GameCardPlayStyleMutationResponse>;
  update_game_card_play_style_by_pk?: Maybe<GameCardPlayStyle>;
  update_game_card_play_style_many?: Maybe<Array<Maybe<GameCardPlayStyleMutationResponse>>>;
  update_game_state?: Maybe<GameStateMutationResponse>;
  update_game_state_by_pk?: Maybe<GameState>;
  update_game_state_many?: Maybe<Array<Maybe<GameStateMutationResponse>>>;
  update_games?: Maybe<GamesMutationResponse>;
  update_games_by_pk?: Maybe<Games>;
  update_games_many?: Maybe<Array<Maybe<GamesMutationResponse>>>;
  update_player_phrases?: Maybe<PlayerPhrasesMutationResponse>;
  update_player_phrases_by_pk?: Maybe<PlayerPhrases>;
  update_player_phrases_many?: Maybe<Array<Maybe<PlayerPhrasesMutationResponse>>>;
  update_players?: Maybe<PlayersMutationResponse>;
  update_players_by_pk?: Maybe<Players>;
  update_players_many?: Maybe<Array<Maybe<PlayersMutationResponse>>>;
  update_rounds?: Maybe<RoundsMutationResponse>;
  update_rounds_by_pk?: Maybe<Rounds>;
  update_rounds_many?: Maybe<Array<Maybe<RoundsMutationResponse>>>;
  update_turn_scorings?: Maybe<TurnScoringsMutationResponse>;
  update_turn_scorings_by_pk?: Maybe<TurnScorings>;
  update_turn_scorings_many?: Maybe<Array<Maybe<TurnScoringsMutationResponse>>>;
  update_turns?: Maybe<TurnsMutationResponse>;
  update_turns_by_pk?: Maybe<Turns>;
  update_turns_many?: Maybe<Array<Maybe<TurnsMutationResponse>>>;
};


export type MutationRootAddAiCardsArgs = {
  gameId: Scalars['String'];
};


export type MutationRootDeleteAiCardRatingsArgs = {
  where: AiCardRatingsBoolExp;
};


export type MutationRootDeleteAiCardRatingsByPkArgs = {
  id: Scalars['uuid'];
};


export type MutationRootDeleteCardsArgs = {
  where: CardsBoolExp;
};


export type MutationRootDeleteCardsByPkArgs = {
  id: Scalars['uuid'];
};


export type MutationRootDeleteGameCardPlayStyleArgs = {
  where: GameCardPlayStyleBoolExp;
};


export type MutationRootDeleteGameCardPlayStyleByPkArgs = {
  value: Scalars['String'];
};


export type MutationRootDeleteGameStateArgs = {
  where: GameStateBoolExp;
};


export type MutationRootDeleteGameStateByPkArgs = {
  value: Scalars['String'];
};


export type MutationRootDeleteGamesArgs = {
  where: GamesBoolExp;
};


export type MutationRootDeleteGamesByPkArgs = {
  id: Scalars['uuid'];
};


export type MutationRootDeletePlayerPhrasesArgs = {
  where: PlayerPhrasesBoolExp;
};


export type MutationRootDeletePlayerPhrasesByPkArgs = {
  id: Scalars['uuid'];
};


export type MutationRootDeletePlayersArgs = {
  where: PlayersBoolExp;
};


export type MutationRootDeletePlayersByPkArgs = {
  id: Scalars['uuid'];
};


export type MutationRootDeleteRoundsArgs = {
  where: RoundsBoolExp;
};


export type MutationRootDeleteRoundsByPkArgs = {
  id: Scalars['uuid'];
};


export type MutationRootDeleteTurnScoringsArgs = {
  where: TurnScoringsBoolExp;
};


export type MutationRootDeleteTurnScoringsByPkArgs = {
  id: Scalars['uuid'];
};


export type MutationRootDeleteTurnsArgs = {
  where: TurnsBoolExp;
};


export type MutationRootDeleteTurnsByPkArgs = {
  id: Scalars['uuid'];
};


export type MutationRootInsertAiCardRatingsArgs = {
  objects: Array<AiCardRatingsInsertInput>;
  on_conflict?: Maybe<AiCardRatingsOnConflict>;
};


export type MutationRootInsertAiCardRatingsOneArgs = {
  object: AiCardRatingsInsertInput;
  on_conflict?: Maybe<AiCardRatingsOnConflict>;
};


export type MutationRootInsertCardsArgs = {
  objects: Array<CardsInsertInput>;
  on_conflict?: Maybe<CardsOnConflict>;
};


export type MutationRootInsertCardsOneArgs = {
  object: CardsInsertInput;
  on_conflict?: Maybe<CardsOnConflict>;
};


export type MutationRootInsertGameCardPlayStyleArgs = {
  objects: Array<GameCardPlayStyleInsertInput>;
  on_conflict?: Maybe<GameCardPlayStyleOnConflict>;
};


export type MutationRootInsertGameCardPlayStyleOneArgs = {
  object: GameCardPlayStyleInsertInput;
  on_conflict?: Maybe<GameCardPlayStyleOnConflict>;
};


export type MutationRootInsertGameStateArgs = {
  objects: Array<GameStateInsertInput>;
  on_conflict?: Maybe<GameStateOnConflict>;
};


export type MutationRootInsertGameStateOneArgs = {
  object: GameStateInsertInput;
  on_conflict?: Maybe<GameStateOnConflict>;
};


export type MutationRootInsertGamesArgs = {
  objects: Array<GamesInsertInput>;
  on_conflict?: Maybe<GamesOnConflict>;
};


export type MutationRootInsertGamesOneArgs = {
  object: GamesInsertInput;
  on_conflict?: Maybe<GamesOnConflict>;
};


export type MutationRootInsertPlayerPhrasesArgs = {
  objects: Array<PlayerPhrasesInsertInput>;
  on_conflict?: Maybe<PlayerPhrasesOnConflict>;
};


export type MutationRootInsertPlayerPhrasesOneArgs = {
  object: PlayerPhrasesInsertInput;
  on_conflict?: Maybe<PlayerPhrasesOnConflict>;
};


export type MutationRootInsertPlayersArgs = {
  objects: Array<PlayersInsertInput>;
  on_conflict?: Maybe<PlayersOnConflict>;
};


export type MutationRootInsertPlayersOneArgs = {
  object: PlayersInsertInput;
  on_conflict?: Maybe<PlayersOnConflict>;
};


export type MutationRootInsertRoundsArgs = {
  objects: Array<RoundsInsertInput>;
  on_conflict?: Maybe<RoundsOnConflict>;
};


export type MutationRootInsertRoundsOneArgs = {
  object: RoundsInsertInput;
  on_conflict?: Maybe<RoundsOnConflict>;
};


export type MutationRootInsertTurnScoringsArgs = {
  objects: Array<TurnScoringsInsertInput>;
  on_conflict?: Maybe<TurnScoringsOnConflict>;
};


export type MutationRootInsertTurnScoringsOneArgs = {
  object: TurnScoringsInsertInput;
  on_conflict?: Maybe<TurnScoringsOnConflict>;
};


export type MutationRootInsertTurnsArgs = {
  objects: Array<TurnsInsertInput>;
  on_conflict?: Maybe<TurnsOnConflict>;
};


export type MutationRootInsertTurnsOneArgs = {
  object: TurnsInsertInput;
  on_conflict?: Maybe<TurnsOnConflict>;
};


export type MutationRootJoinGameArgs = {
  clientUuid: Scalars['String'];
  gameId: Scalars['String'];
};


export type MutationRootUpdateAiCardRatingsArgs = {
  _inc?: Maybe<AiCardRatingsIncInput>;
  _set?: Maybe<AiCardRatingsSetInput>;
  where: AiCardRatingsBoolExp;
};


export type MutationRootUpdateAiCardRatingsByPkArgs = {
  _inc?: Maybe<AiCardRatingsIncInput>;
  _set?: Maybe<AiCardRatingsSetInput>;
  pk_columns: AiCardRatingsPkColumnsInput;
};


export type MutationRootUpdateAiCardRatingsManyArgs = {
  updates: Array<AiCardRatingsUpdates>;
};


export type MutationRootUpdateCardsArgs = {
  _set?: Maybe<CardsSetInput>;
  where: CardsBoolExp;
};


export type MutationRootUpdateCardsByPkArgs = {
  _set?: Maybe<CardsSetInput>;
  pk_columns: CardsPkColumnsInput;
};


export type MutationRootUpdateCardsManyArgs = {
  updates: Array<CardsUpdates>;
};


export type MutationRootUpdateGameCardPlayStyleArgs = {
  _set?: Maybe<GameCardPlayStyleSetInput>;
  where: GameCardPlayStyleBoolExp;
};


export type MutationRootUpdateGameCardPlayStyleByPkArgs = {
  _set?: Maybe<GameCardPlayStyleSetInput>;
  pk_columns: GameCardPlayStylePkColumnsInput;
};


export type MutationRootUpdateGameCardPlayStyleManyArgs = {
  updates: Array<GameCardPlayStyleUpdates>;
};


export type MutationRootUpdateGameStateArgs = {
  _set?: Maybe<GameStateSetInput>;
  where: GameStateBoolExp;
};


export type MutationRootUpdateGameStateByPkArgs = {
  _set?: Maybe<GameStateSetInput>;
  pk_columns: GameStatePkColumnsInput;
};


export type MutationRootUpdateGameStateManyArgs = {
  updates: Array<GameStateUpdates>;
};


export type MutationRootUpdateGamesArgs = {
  _inc?: Maybe<GamesIncInput>;
  _set?: Maybe<GamesSetInput>;
  where: GamesBoolExp;
};


export type MutationRootUpdateGamesByPkArgs = {
  _inc?: Maybe<GamesIncInput>;
  _set?: Maybe<GamesSetInput>;
  pk_columns: GamesPkColumnsInput;
};


export type MutationRootUpdateGamesManyArgs = {
  updates: Array<GamesUpdates>;
};


export type MutationRootUpdatePlayerPhrasesArgs = {
  _inc?: Maybe<PlayerPhrasesIncInput>;
  _set?: Maybe<PlayerPhrasesSetInput>;
  where: PlayerPhrasesBoolExp;
};


export type MutationRootUpdatePlayerPhrasesByPkArgs = {
  _inc?: Maybe<PlayerPhrasesIncInput>;
  _set?: Maybe<PlayerPhrasesSetInput>;
  pk_columns: PlayerPhrasesPkColumnsInput;
};


export type MutationRootUpdatePlayerPhrasesManyArgs = {
  updates: Array<PlayerPhrasesUpdates>;
};


export type MutationRootUpdatePlayersArgs = {
  _inc?: Maybe<PlayersIncInput>;
  _set?: Maybe<PlayersSetInput>;
  where: PlayersBoolExp;
};


export type MutationRootUpdatePlayersByPkArgs = {
  _inc?: Maybe<PlayersIncInput>;
  _set?: Maybe<PlayersSetInput>;
  pk_columns: PlayersPkColumnsInput;
};


export type MutationRootUpdatePlayersManyArgs = {
  updates: Array<PlayersUpdates>;
};


export type MutationRootUpdateRoundsArgs = {
  _inc?: Maybe<RoundsIncInput>;
  _set?: Maybe<RoundsSetInput>;
  where: RoundsBoolExp;
};


export type MutationRootUpdateRoundsByPkArgs = {
  _inc?: Maybe<RoundsIncInput>;
  _set?: Maybe<RoundsSetInput>;
  pk_columns: RoundsPkColumnsInput;
};


export type MutationRootUpdateRoundsManyArgs = {
  updates: Array<RoundsUpdates>;
};


export type MutationRootUpdateTurnScoringsArgs = {
  _inc?: Maybe<TurnScoringsIncInput>;
  _set?: Maybe<TurnScoringsSetInput>;
  where: TurnScoringsBoolExp;
};


export type MutationRootUpdateTurnScoringsByPkArgs = {
  _inc?: Maybe<TurnScoringsIncInput>;
  _set?: Maybe<TurnScoringsSetInput>;
  pk_columns: TurnScoringsPkColumnsInput;
};


export type MutationRootUpdateTurnScoringsManyArgs = {
  updates: Array<TurnScoringsUpdates>;
};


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


export type MutationRootUpdateTurnsManyArgs = {
  updates: Array<TurnsUpdates>;
};

export type NewGameOutput = {
  join_code: Scalars['String'];
};

export enum OrderBy {
  Asc = 'asc',
  AscNullsFirst = 'asc_nulls_first',
  AscNullsLast = 'asc_nulls_last',
  Desc = 'desc',
  DescNullsFirst = 'desc_nulls_first',
  DescNullsLast = 'desc_nulls_last'
}

export type PlayerPhrases = {
  card?: Maybe<Cards>;
  card_id?: Maybe<Scalars['uuid']>;
  created_at: Scalars['timestamptz'];
  id: Scalars['uuid'];
  stars?: Maybe<Scalars['smallint']>;
  updated_at: Scalars['timestamptz'];
  word: Scalars['String'];
};

export type PlayerPhrasesAggregate = {
  aggregate?: Maybe<PlayerPhrasesAggregateFields>;
  nodes: Array<PlayerPhrases>;
};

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


export type PlayerPhrasesAggregateFieldsCountArgs = {
  columns?: Maybe<Array<PlayerPhrasesSelectColumn>>;
  distinct?: Maybe<Scalars['Boolean']>;
};

export type PlayerPhrasesAvgFields = {
  stars?: Maybe<Scalars['Float']>;
};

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

export enum PlayerPhrasesConstraint {
  PlayerPhrasesCardIdKey = 'player_phrases_card_id_key',
  PlayerPhrasesPkey = 'player_phrases_pkey'
}

export type PlayerPhrasesIncInput = {
  stars?: Maybe<Scalars['smallint']>;
};

export type PlayerPhrasesInsertInput = {
  card?: Maybe<CardsObjRelInsertInput>;
  card_id?: Maybe<Scalars['uuid']>;
  created_at?: Maybe<Scalars['timestamptz']>;
  id?: Maybe<Scalars['uuid']>;
  stars?: Maybe<Scalars['smallint']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  word?: Maybe<Scalars['String']>;
};

export type PlayerPhrasesMaxFields = {
  card_id?: Maybe<Scalars['uuid']>;
  created_at?: Maybe<Scalars['timestamptz']>;
  id?: Maybe<Scalars['uuid']>;
  stars?: Maybe<Scalars['smallint']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  word?: Maybe<Scalars['String']>;
};

export type PlayerPhrasesMinFields = {
  card_id?: Maybe<Scalars['uuid']>;
  created_at?: Maybe<Scalars['timestamptz']>;
  id?: Maybe<Scalars['uuid']>;
  stars?: Maybe<Scalars['smallint']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  word?: Maybe<Scalars['String']>;
};

export type PlayerPhrasesMutationResponse = {
  affected_rows: Scalars['Int'];
  returning: Array<PlayerPhrases>;
};

export type PlayerPhrasesOnConflict = {
  constraint: PlayerPhrasesConstraint;
  update_columns: Array<PlayerPhrasesUpdateColumn>;
  where?: Maybe<PlayerPhrasesBoolExp>;
};

export type PlayerPhrasesOrderBy = {
  card?: Maybe<CardsOrderBy>;
  card_id?: Maybe<OrderBy>;
  created_at?: Maybe<OrderBy>;
  id?: Maybe<OrderBy>;
  stars?: Maybe<OrderBy>;
  updated_at?: Maybe<OrderBy>;
  word?: Maybe<OrderBy>;
};

export type PlayerPhrasesPkColumnsInput = {
  id: Scalars['uuid'];
};

export enum PlayerPhrasesSelectColumn {
  CardId = 'card_id',
  CreatedAt = 'created_at',
  Id = 'id',
  Stars = 'stars',
  UpdatedAt = 'updated_at',
  Word = 'word'
}

export type PlayerPhrasesSetInput = {
  card_id?: Maybe<Scalars['uuid']>;
  created_at?: Maybe<Scalars['timestamptz']>;
  id?: Maybe<Scalars['uuid']>;
  stars?: Maybe<Scalars['smallint']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  word?: Maybe<Scalars['String']>;
};

export type PlayerPhrasesStddevFields = {
  stars?: Maybe<Scalars['Float']>;
};

export type PlayerPhrasesStddevPopFields = {
  stars?: Maybe<Scalars['Float']>;
};

export type PlayerPhrasesStddevSampFields = {
  stars?: Maybe<Scalars['Float']>;
};

export type PlayerPhrasesStreamCursorInput = {
  initial_value: PlayerPhrasesStreamCursorValueInput;
  ordering?: Maybe<CursorOrdering>;
};

export type PlayerPhrasesStreamCursorValueInput = {
  card_id?: Maybe<Scalars['uuid']>;
  created_at?: Maybe<Scalars['timestamptz']>;
  id?: Maybe<Scalars['uuid']>;
  stars?: Maybe<Scalars['smallint']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  word?: Maybe<Scalars['String']>;
};

export type PlayerPhrasesSumFields = {
  stars?: Maybe<Scalars['smallint']>;
};

export enum PlayerPhrasesUpdateColumn {
  CardId = 'card_id',
  CreatedAt = 'created_at',
  Id = 'id',
  Stars = 'stars',
  UpdatedAt = 'updated_at',
  Word = 'word'
}

export type PlayerPhrasesUpdates = {
  _inc?: Maybe<PlayerPhrasesIncInput>;
  _set?: Maybe<PlayerPhrasesSetInput>;
  where: PlayerPhrasesBoolExp;
};

export type PlayerPhrasesVarPopFields = {
  stars?: Maybe<Scalars['Float']>;
};

export type PlayerPhrasesVarSampFields = {
  stars?: Maybe<Scalars['Float']>;
};

export type PlayerPhrasesVarianceFields = {
  stars?: Maybe<Scalars['Float']>;
};

export type Players = {
  client_uuid?: Maybe<Scalars['uuid']>;
  created_at: Scalars['timestamptz'];
  game: Games;
  game_id: Scalars['uuid'];
  id: Scalars['uuid'];
  team?: Maybe<Scalars['String']>;
  team_sequence?: Maybe<Scalars['Int']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  username?: Maybe<Scalars['String']>;
};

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


export type PlayersAggregateFieldsCountArgs = {
  columns?: Maybe<Array<PlayersSelectColumn>>;
  distinct?: Maybe<Scalars['Boolean']>;
};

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

export type PlayersArrRelInsertInput = {
  data: Array<PlayersInsertInput>;
  on_conflict?: Maybe<PlayersOnConflict>;
};

export type PlayersAvgFields = {
  team_sequence?: Maybe<Scalars['Float']>;
};

export type PlayersAvgOrderBy = {
  team_sequence?: Maybe<OrderBy>;
};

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

export enum PlayersConstraint {
  PlayersClientUuidGameIdKey = 'players_client_uuid_game_id_key',
  PlayersPkey = 'players_pkey'
}

export type PlayersIncInput = {
  team_sequence?: Maybe<Scalars['Int']>;
};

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

export type PlayersMutationResponse = {
  affected_rows: Scalars['Int'];
  returning: Array<Players>;
};

export type PlayersObjRelInsertInput = {
  data: PlayersInsertInput;
  on_conflict?: Maybe<PlayersOnConflict>;
};

export type PlayersOnConflict = {
  constraint: PlayersConstraint;
  update_columns: Array<PlayersUpdateColumn>;
  where?: Maybe<PlayersBoolExp>;
};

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

export type PlayersPkColumnsInput = {
  id: Scalars['uuid'];
};

export enum PlayersSelectColumn {
  ClientUuid = 'client_uuid',
  CreatedAt = 'created_at',
  GameId = 'game_id',
  Id = 'id',
  Team = 'team',
  TeamSequence = 'team_sequence',
  UpdatedAt = 'updated_at',
  Username = 'username'
}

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

export type PlayersStddevFields = {
  team_sequence?: Maybe<Scalars['Float']>;
};

export type PlayersStddevOrderBy = {
  team_sequence?: Maybe<OrderBy>;
};

export type PlayersStddevPopFields = {
  team_sequence?: Maybe<Scalars['Float']>;
};

export type PlayersStddevPopOrderBy = {
  team_sequence?: Maybe<OrderBy>;
};

export type PlayersStddevSampFields = {
  team_sequence?: Maybe<Scalars['Float']>;
};

export type PlayersStddevSampOrderBy = {
  team_sequence?: Maybe<OrderBy>;
};

export type PlayersStreamCursorInput = {
  initial_value: PlayersStreamCursorValueInput;
  ordering?: Maybe<CursorOrdering>;
};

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

export type PlayersSumFields = {
  team_sequence?: Maybe<Scalars['Int']>;
};

export type PlayersSumOrderBy = {
  team_sequence?: Maybe<OrderBy>;
};

export enum PlayersUpdateColumn {
  ClientUuid = 'client_uuid',
  CreatedAt = 'created_at',
  GameId = 'game_id',
  Id = 'id',
  Team = 'team',
  TeamSequence = 'team_sequence',
  UpdatedAt = 'updated_at',
  Username = 'username'
}

export type PlayersUpdates = {
  _inc?: Maybe<PlayersIncInput>;
  _set?: Maybe<PlayersSetInput>;
  where: PlayersBoolExp;
};

export type PlayersVarPopFields = {
  team_sequence?: Maybe<Scalars['Float']>;
};

export type PlayersVarPopOrderBy = {
  team_sequence?: Maybe<OrderBy>;
};

export type PlayersVarSampFields = {
  team_sequence?: Maybe<Scalars['Float']>;
};

export type PlayersVarSampOrderBy = {
  team_sequence?: Maybe<OrderBy>;
};

export type PlayersVarianceFields = {
  team_sequence?: Maybe<Scalars['Float']>;
};

export type PlayersVarianceOrderBy = {
  team_sequence?: Maybe<OrderBy>;
};

export type QueryRoot = {
  ai_card_ratings: Array<AiCardRatings>;
  ai_card_ratings_aggregate: AiCardRatingsAggregate;
  ai_card_ratings_by_pk?: Maybe<AiCardRatings>;
  cards: Array<Cards>;
  cards_aggregate: CardsAggregate;
  cards_by_pk?: Maybe<Cards>;
  game_card_play_style: Array<GameCardPlayStyle>;
  game_card_play_style_aggregate: GameCardPlayStyleAggregate;
  game_card_play_style_by_pk?: Maybe<GameCardPlayStyle>;
  game_state: Array<GameState>;
  game_state_aggregate: GameStateAggregate;
  game_state_by_pk?: Maybe<GameState>;
  games: Array<Games>;
  games_aggregate: GamesAggregate;
  games_by_pk?: Maybe<Games>;
  player_phrases: Array<PlayerPhrases>;
  player_phrases_aggregate: PlayerPhrasesAggregate;
  player_phrases_by_pk?: Maybe<PlayerPhrases>;
  players: Array<Players>;
  players_aggregate: PlayersAggregate;
  players_by_pk?: Maybe<Players>;
  rounds: Array<Rounds>;
  rounds_aggregate: RoundsAggregate;
  rounds_by_pk?: Maybe<Rounds>;
  server_time: Array<ServerTime>;
  server_time_aggregate: ServerTimeAggregate;
  turn_scorings: Array<TurnScorings>;
  turn_scorings_aggregate: TurnScoringsAggregate;
  turn_scorings_by_pk?: Maybe<TurnScorings>;
  turns: Array<Turns>;
  turns_aggregate: TurnsAggregate;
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

export type Rounds = {
  created_at?: Maybe<Scalars['timestamptz']>;
  game: Games;
  game_id: Scalars['uuid'];
  id: Scalars['uuid'];
  order_sequence: Scalars['Int'];
  updated_at?: Maybe<Scalars['timestamptz']>;
  value: Scalars['String'];
};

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


export type RoundsAggregateFieldsCountArgs = {
  columns?: Maybe<Array<RoundsSelectColumn>>;
  distinct?: Maybe<Scalars['Boolean']>;
};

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

export type RoundsArrRelInsertInput = {
  data: Array<RoundsInsertInput>;
  on_conflict?: Maybe<RoundsOnConflict>;
};

export type RoundsAvgFields = {
  order_sequence?: Maybe<Scalars['Float']>;
};

export type RoundsAvgOrderBy = {
  order_sequence?: Maybe<OrderBy>;
};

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

export enum RoundsConstraint {
  RoundsPkey = 'rounds_pkey'
}

export type RoundsIncInput = {
  order_sequence?: Maybe<Scalars['Int']>;
};

export type RoundsInsertInput = {
  created_at?: Maybe<Scalars['timestamptz']>;
  game?: Maybe<GamesObjRelInsertInput>;
  game_id?: Maybe<Scalars['uuid']>;
  id?: Maybe<Scalars['uuid']>;
  order_sequence?: Maybe<Scalars['Int']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  value?: Maybe<Scalars['String']>;
};

export type RoundsMaxFields = {
  created_at?: Maybe<Scalars['timestamptz']>;
  game_id?: Maybe<Scalars['uuid']>;
  id?: Maybe<Scalars['uuid']>;
  order_sequence?: Maybe<Scalars['Int']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  value?: Maybe<Scalars['String']>;
};

export type RoundsMaxOrderBy = {
  created_at?: Maybe<OrderBy>;
  game_id?: Maybe<OrderBy>;
  id?: Maybe<OrderBy>;
  order_sequence?: Maybe<OrderBy>;
  updated_at?: Maybe<OrderBy>;
  value?: Maybe<OrderBy>;
};

export type RoundsMinFields = {
  created_at?: Maybe<Scalars['timestamptz']>;
  game_id?: Maybe<Scalars['uuid']>;
  id?: Maybe<Scalars['uuid']>;
  order_sequence?: Maybe<Scalars['Int']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  value?: Maybe<Scalars['String']>;
};

export type RoundsMinOrderBy = {
  created_at?: Maybe<OrderBy>;
  game_id?: Maybe<OrderBy>;
  id?: Maybe<OrderBy>;
  order_sequence?: Maybe<OrderBy>;
  updated_at?: Maybe<OrderBy>;
  value?: Maybe<OrderBy>;
};

export type RoundsMutationResponse = {
  affected_rows: Scalars['Int'];
  returning: Array<Rounds>;
};

export type RoundsOnConflict = {
  constraint: RoundsConstraint;
  update_columns: Array<RoundsUpdateColumn>;
  where?: Maybe<RoundsBoolExp>;
};

export type RoundsOrderBy = {
  created_at?: Maybe<OrderBy>;
  game?: Maybe<GamesOrderBy>;
  game_id?: Maybe<OrderBy>;
  id?: Maybe<OrderBy>;
  order_sequence?: Maybe<OrderBy>;
  updated_at?: Maybe<OrderBy>;
  value?: Maybe<OrderBy>;
};

export type RoundsPkColumnsInput = {
  id: Scalars['uuid'];
};

export enum RoundsSelectColumn {
  CreatedAt = 'created_at',
  GameId = 'game_id',
  Id = 'id',
  OrderSequence = 'order_sequence',
  UpdatedAt = 'updated_at',
  Value = 'value'
}

export type RoundsSetInput = {
  created_at?: Maybe<Scalars['timestamptz']>;
  game_id?: Maybe<Scalars['uuid']>;
  id?: Maybe<Scalars['uuid']>;
  order_sequence?: Maybe<Scalars['Int']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  value?: Maybe<Scalars['String']>;
};

export type RoundsStddevFields = {
  order_sequence?: Maybe<Scalars['Float']>;
};

export type RoundsStddevOrderBy = {
  order_sequence?: Maybe<OrderBy>;
};

export type RoundsStddevPopFields = {
  order_sequence?: Maybe<Scalars['Float']>;
};

export type RoundsStddevPopOrderBy = {
  order_sequence?: Maybe<OrderBy>;
};

export type RoundsStddevSampFields = {
  order_sequence?: Maybe<Scalars['Float']>;
};

export type RoundsStddevSampOrderBy = {
  order_sequence?: Maybe<OrderBy>;
};

export type RoundsStreamCursorInput = {
  initial_value: RoundsStreamCursorValueInput;
  ordering?: Maybe<CursorOrdering>;
};

export type RoundsStreamCursorValueInput = {
  created_at?: Maybe<Scalars['timestamptz']>;
  game_id?: Maybe<Scalars['uuid']>;
  id?: Maybe<Scalars['uuid']>;
  order_sequence?: Maybe<Scalars['Int']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
  value?: Maybe<Scalars['String']>;
};

export type RoundsSumFields = {
  order_sequence?: Maybe<Scalars['Int']>;
};

export type RoundsSumOrderBy = {
  order_sequence?: Maybe<OrderBy>;
};

export enum RoundsUpdateColumn {
  CreatedAt = 'created_at',
  GameId = 'game_id',
  Id = 'id',
  OrderSequence = 'order_sequence',
  UpdatedAt = 'updated_at',
  Value = 'value'
}

export type RoundsUpdates = {
  _inc?: Maybe<RoundsIncInput>;
  _set?: Maybe<RoundsSetInput>;
  where: RoundsBoolExp;
};

export type RoundsVarPopFields = {
  order_sequence?: Maybe<Scalars['Float']>;
};

export type RoundsVarPopOrderBy = {
  order_sequence?: Maybe<OrderBy>;
};

export type RoundsVarSampFields = {
  order_sequence?: Maybe<Scalars['Float']>;
};

export type RoundsVarSampOrderBy = {
  order_sequence?: Maybe<OrderBy>;
};

export type RoundsVarianceFields = {
  order_sequence?: Maybe<Scalars['Float']>;
};

export type RoundsVarianceOrderBy = {
  order_sequence?: Maybe<OrderBy>;
};

export type ServerTime = {
  now?: Maybe<Scalars['timestamptz']>;
};

export type ServerTimeAggregate = {
  aggregate?: Maybe<ServerTimeAggregateFields>;
  nodes: Array<ServerTime>;
};

export type ServerTimeAggregateFields = {
  count: Scalars['Int'];
  max?: Maybe<ServerTimeMaxFields>;
  min?: Maybe<ServerTimeMinFields>;
};


export type ServerTimeAggregateFieldsCountArgs = {
  columns?: Maybe<Array<ServerTimeSelectColumn>>;
  distinct?: Maybe<Scalars['Boolean']>;
};

export type ServerTimeBoolExp = {
  _and?: Maybe<Array<ServerTimeBoolExp>>;
  _not?: Maybe<ServerTimeBoolExp>;
  _or?: Maybe<Array<ServerTimeBoolExp>>;
  now?: Maybe<TimestamptzComparisonExp>;
};

export type ServerTimeMaxFields = {
  now?: Maybe<Scalars['timestamptz']>;
};

export type ServerTimeMinFields = {
  now?: Maybe<Scalars['timestamptz']>;
};

export type ServerTimeOrderBy = {
  now?: Maybe<OrderBy>;
};

export enum ServerTimeSelectColumn {
  Now = 'now'
}

export type ServerTimeStreamCursorInput = {
  initial_value: ServerTimeStreamCursorValueInput;
  ordering?: Maybe<CursorOrdering>;
};

export type ServerTimeStreamCursorValueInput = {
  now?: Maybe<Scalars['timestamptz']>;
};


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

export type StringComparisonExp = {
  _eq?: Maybe<Scalars['String']>;
  _gt?: Maybe<Scalars['String']>;
  _gte?: Maybe<Scalars['String']>;
  _ilike?: Maybe<Scalars['String']>;
  _in?: Maybe<Array<Scalars['String']>>;
  _iregex?: Maybe<Scalars['String']>;
  _is_null?: Maybe<Scalars['Boolean']>;
  _like?: Maybe<Scalars['String']>;
  _lt?: Maybe<Scalars['String']>;
  _lte?: Maybe<Scalars['String']>;
  _neq?: Maybe<Scalars['String']>;
  _nilike?: Maybe<Scalars['String']>;
  _nin?: Maybe<Array<Scalars['String']>>;
  _niregex?: Maybe<Scalars['String']>;
  _nlike?: Maybe<Scalars['String']>;
  _nregex?: Maybe<Scalars['String']>;
  _nsimilar?: Maybe<Scalars['String']>;
  _regex?: Maybe<Scalars['String']>;
  _similar?: Maybe<Scalars['String']>;
};

export type SubscriptionRoot = {
  ai_card_ratings: Array<AiCardRatings>;
  ai_card_ratings_aggregate: AiCardRatingsAggregate;
  ai_card_ratings_by_pk?: Maybe<AiCardRatings>;
  ai_card_ratings_stream: Array<AiCardRatings>;
  cards: Array<Cards>;
  cards_aggregate: CardsAggregate;
  cards_by_pk?: Maybe<Cards>;
  cards_stream: Array<Cards>;
  game_card_play_style: Array<GameCardPlayStyle>;
  game_card_play_style_aggregate: GameCardPlayStyleAggregate;
  game_card_play_style_by_pk?: Maybe<GameCardPlayStyle>;
  game_card_play_style_stream: Array<GameCardPlayStyle>;
  game_state: Array<GameState>;
  game_state_aggregate: GameStateAggregate;
  game_state_by_pk?: Maybe<GameState>;
  game_state_stream: Array<GameState>;
  games: Array<Games>;
  games_aggregate: GamesAggregate;
  games_by_pk?: Maybe<Games>;
  games_stream: Array<Games>;
  player_phrases: Array<PlayerPhrases>;
  player_phrases_aggregate: PlayerPhrasesAggregate;
  player_phrases_by_pk?: Maybe<PlayerPhrases>;
  player_phrases_stream: Array<PlayerPhrases>;
  players: Array<Players>;
  players_aggregate: PlayersAggregate;
  players_by_pk?: Maybe<Players>;
  players_stream: Array<Players>;
  rounds: Array<Rounds>;
  rounds_aggregate: RoundsAggregate;
  rounds_by_pk?: Maybe<Rounds>;
  rounds_stream: Array<Rounds>;
  server_time: Array<ServerTime>;
  server_time_aggregate: ServerTimeAggregate;
  server_time_stream: Array<ServerTime>;
  turn_scorings: Array<TurnScorings>;
  turn_scorings_aggregate: TurnScoringsAggregate;
  turn_scorings_by_pk?: Maybe<TurnScorings>;
  turn_scorings_stream: Array<TurnScorings>;
  turns: Array<Turns>;
  turns_aggregate: TurnsAggregate;
  turns_by_pk?: Maybe<Turns>;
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

export type TurnScorings = {
  card_id: Scalars['uuid'];
  created_at: Scalars['timestamptz'];
  ended_at: Scalars['timestamptz'];
  id: Scalars['uuid'];
  score: Scalars['Int'];
  started_at: Scalars['timestamptz'];
  status: Scalars['String'];
  turn: Turns;
  turn_id: Scalars['uuid'];
  updated_at?: Maybe<Scalars['timestamptz']>;
};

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


export type TurnScoringsAggregateFieldsCountArgs = {
  columns?: Maybe<Array<TurnScoringsSelectColumn>>;
  distinct?: Maybe<Scalars['Boolean']>;
};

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

export type TurnScoringsArrRelInsertInput = {
  data: Array<TurnScoringsInsertInput>;
  on_conflict?: Maybe<TurnScoringsOnConflict>;
};

export type TurnScoringsAvgFields = {
  score?: Maybe<Scalars['Float']>;
};

export type TurnScoringsAvgOrderBy = {
  score?: Maybe<OrderBy>;
};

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

export enum TurnScoringsConstraint {
  TurnScoringsPkey = 'turn_scorings_pkey'
}

export type TurnScoringsIncInput = {
  score?: Maybe<Scalars['Int']>;
};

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

export type TurnScoringsMutationResponse = {
  affected_rows: Scalars['Int'];
  returning: Array<TurnScorings>;
};

export type TurnScoringsOnConflict = {
  constraint: TurnScoringsConstraint;
  update_columns: Array<TurnScoringsUpdateColumn>;
  where?: Maybe<TurnScoringsBoolExp>;
};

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

export type TurnScoringsPkColumnsInput = {
  id: Scalars['uuid'];
};

export enum TurnScoringsSelectColumn {
  CardId = 'card_id',
  CreatedAt = 'created_at',
  EndedAt = 'ended_at',
  Id = 'id',
  Score = 'score',
  StartedAt = 'started_at',
  Status = 'status',
  TurnId = 'turn_id',
  UpdatedAt = 'updated_at'
}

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

export type TurnScoringsStddevFields = {
  score?: Maybe<Scalars['Float']>;
};

export type TurnScoringsStddevOrderBy = {
  score?: Maybe<OrderBy>;
};

export type TurnScoringsStddevPopFields = {
  score?: Maybe<Scalars['Float']>;
};

export type TurnScoringsStddevPopOrderBy = {
  score?: Maybe<OrderBy>;
};

export type TurnScoringsStddevSampFields = {
  score?: Maybe<Scalars['Float']>;
};

export type TurnScoringsStddevSampOrderBy = {
  score?: Maybe<OrderBy>;
};

export type TurnScoringsStreamCursorInput = {
  initial_value: TurnScoringsStreamCursorValueInput;
  ordering?: Maybe<CursorOrdering>;
};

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

export type TurnScoringsSumFields = {
  score?: Maybe<Scalars['Int']>;
};

export type TurnScoringsSumOrderBy = {
  score?: Maybe<OrderBy>;
};

export enum TurnScoringsUpdateColumn {
  CardId = 'card_id',
  CreatedAt = 'created_at',
  EndedAt = 'ended_at',
  Id = 'id',
  Score = 'score',
  StartedAt = 'started_at',
  Status = 'status',
  TurnId = 'turn_id',
  UpdatedAt = 'updated_at'
}

export type TurnScoringsUpdates = {
  _inc?: Maybe<TurnScoringsIncInput>;
  _set?: Maybe<TurnScoringsSetInput>;
  where: TurnScoringsBoolExp;
};

export type TurnScoringsVarPopFields = {
  score?: Maybe<Scalars['Float']>;
};

export type TurnScoringsVarPopOrderBy = {
  score?: Maybe<OrderBy>;
};

export type TurnScoringsVarSampFields = {
  score?: Maybe<Scalars['Float']>;
};

export type TurnScoringsVarSampOrderBy = {
  score?: Maybe<OrderBy>;
};

export type TurnScoringsVarianceFields = {
  score?: Maybe<Scalars['Float']>;
};

export type TurnScoringsVarianceOrderBy = {
  score?: Maybe<OrderBy>;
};

export type Turns = {
  completed_card_ids: Scalars['jsonb'];
  created_at: Scalars['timestamptz'];
  ended_at?: Maybe<Scalars['timestamptz']>;
  game: Games;
  game_id: Scalars['uuid'];
  id: Scalars['uuid'];
  player: Players;
  player_id: Scalars['uuid'];
  review_started_at?: Maybe<Scalars['timestamptz']>;
  round_id?: Maybe<Scalars['uuid']>;
  scorings: Array<TurnScorings>;
  scorings_aggregate: TurnScoringsAggregate;
  seconds_per_turn_override?: Maybe<Scalars['Int']>;
  sequential_id: Scalars['Int'];
  started_at?: Maybe<Scalars['timestamptz']>;
  updated_at?: Maybe<Scalars['timestamptz']>;
};


export type TurnsCompletedCardIdsArgs = {
  path?: Maybe<Scalars['String']>;
};


export type TurnsScoringsArgs = {
  distinct_on?: Maybe<Array<TurnScoringsSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<TurnScoringsOrderBy>>;
  where?: Maybe<TurnScoringsBoolExp>;
};


export type TurnsScoringsAggregateArgs = {
  distinct_on?: Maybe<Array<TurnScoringsSelectColumn>>;
  limit?: Maybe<Scalars['Int']>;
  offset?: Maybe<Scalars['Int']>;
  order_by?: Maybe<Array<TurnScoringsOrderBy>>;
  where?: Maybe<TurnScoringsBoolExp>;
};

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


export type TurnsAggregateFieldsCountArgs = {
  columns?: Maybe<Array<TurnsSelectColumn>>;
  distinct?: Maybe<Scalars['Boolean']>;
};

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

export type TurnsAppendInput = {
  completed_card_ids?: Maybe<Scalars['jsonb']>;
};

export type TurnsArrRelInsertInput = {
  data: Array<TurnsInsertInput>;
  on_conflict?: Maybe<TurnsOnConflict>;
};

export type TurnsAvgFields = {
  seconds_per_turn_override?: Maybe<Scalars['Float']>;
  sequential_id?: Maybe<Scalars['Float']>;
};

export type TurnsAvgOrderBy = {
  seconds_per_turn_override?: Maybe<OrderBy>;
  sequential_id?: Maybe<OrderBy>;
};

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

export enum TurnsConstraint {
  TurnsPkey = 'turns_pkey'
}

export type TurnsDeleteAtPathInput = {
  completed_card_ids?: Maybe<Array<Scalars['String']>>;
};

export type TurnsDeleteElemInput = {
  completed_card_ids?: Maybe<Scalars['Int']>;
};

export type TurnsDeleteKeyInput = {
  completed_card_ids?: Maybe<Scalars['String']>;
};

export type TurnsIncInput = {
  seconds_per_turn_override?: Maybe<Scalars['Int']>;
  sequential_id?: Maybe<Scalars['Int']>;
};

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

export type TurnsMutationResponse = {
  affected_rows: Scalars['Int'];
  returning: Array<Turns>;
};

export type TurnsObjRelInsertInput = {
  data: TurnsInsertInput;
  on_conflict?: Maybe<TurnsOnConflict>;
};

export type TurnsOnConflict = {
  constraint: TurnsConstraint;
  update_columns: Array<TurnsUpdateColumn>;
  where?: Maybe<TurnsBoolExp>;
};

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

export type TurnsPkColumnsInput = {
  id: Scalars['uuid'];
};

export type TurnsPrependInput = {
  completed_card_ids?: Maybe<Scalars['jsonb']>;
};

export enum TurnsSelectColumn {
  CompletedCardIds = 'completed_card_ids',
  CreatedAt = 'created_at',
  EndedAt = 'ended_at',
  GameId = 'game_id',
  Id = 'id',
  PlayerId = 'player_id',
  ReviewStartedAt = 'review_started_at',
  RoundId = 'round_id',
  SecondsPerTurnOverride = 'seconds_per_turn_override',
  SequentialId = 'sequential_id',
  StartedAt = 'started_at',
  UpdatedAt = 'updated_at'
}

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

export type TurnsStddevFields = {
  seconds_per_turn_override?: Maybe<Scalars['Float']>;
  sequential_id?: Maybe<Scalars['Float']>;
};

export type TurnsStddevOrderBy = {
  seconds_per_turn_override?: Maybe<OrderBy>;
  sequential_id?: Maybe<OrderBy>;
};

export type TurnsStddevPopFields = {
  seconds_per_turn_override?: Maybe<Scalars['Float']>;
  sequential_id?: Maybe<Scalars['Float']>;
};

export type TurnsStddevPopOrderBy = {
  seconds_per_turn_override?: Maybe<OrderBy>;
  sequential_id?: Maybe<OrderBy>;
};

export type TurnsStddevSampFields = {
  seconds_per_turn_override?: Maybe<Scalars['Float']>;
  sequential_id?: Maybe<Scalars['Float']>;
};

export type TurnsStddevSampOrderBy = {
  seconds_per_turn_override?: Maybe<OrderBy>;
  sequential_id?: Maybe<OrderBy>;
};

export type TurnsStreamCursorInput = {
  initial_value: TurnsStreamCursorValueInput;
  ordering?: Maybe<CursorOrdering>;
};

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

export type TurnsSumFields = {
  seconds_per_turn_override?: Maybe<Scalars['Int']>;
  sequential_id?: Maybe<Scalars['Int']>;
};

export type TurnsSumOrderBy = {
  seconds_per_turn_override?: Maybe<OrderBy>;
  sequential_id?: Maybe<OrderBy>;
};

export enum TurnsUpdateColumn {
  CompletedCardIds = 'completed_card_ids',
  CreatedAt = 'created_at',
  EndedAt = 'ended_at',
  GameId = 'game_id',
  Id = 'id',
  PlayerId = 'player_id',
  ReviewStartedAt = 'review_started_at',
  RoundId = 'round_id',
  SecondsPerTurnOverride = 'seconds_per_turn_override',
  SequentialId = 'sequential_id',
  StartedAt = 'started_at',
  UpdatedAt = 'updated_at'
}

export type TurnsUpdates = {
  _append?: Maybe<TurnsAppendInput>;
  _delete_at_path?: Maybe<TurnsDeleteAtPathInput>;
  _delete_elem?: Maybe<TurnsDeleteElemInput>;
  _delete_key?: Maybe<TurnsDeleteKeyInput>;
  _inc?: Maybe<TurnsIncInput>;
  _prepend?: Maybe<TurnsPrependInput>;
  _set?: Maybe<TurnsSetInput>;
  where: TurnsBoolExp;
};

export type TurnsVarPopFields = {
  seconds_per_turn_override?: Maybe<Scalars['Float']>;
  sequential_id?: Maybe<Scalars['Float']>;
};

export type TurnsVarPopOrderBy = {
  seconds_per_turn_override?: Maybe<OrderBy>;
  sequential_id?: Maybe<OrderBy>;
};

export type TurnsVarSampFields = {
  seconds_per_turn_override?: Maybe<Scalars['Float']>;
  sequential_id?: Maybe<Scalars['Float']>;
};

export type TurnsVarSampOrderBy = {
  seconds_per_turn_override?: Maybe<OrderBy>;
  sequential_id?: Maybe<OrderBy>;
};

export type TurnsVarianceFields = {
  seconds_per_turn_override?: Maybe<Scalars['Float']>;
  sequential_id?: Maybe<Scalars['Float']>;
};

export type TurnsVarianceOrderBy = {
  seconds_per_turn_override?: Maybe<OrderBy>;
  sequential_id?: Maybe<OrderBy>;
};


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

export type CurrentPlayerQueryVariables = {
  clientUuid: Scalars['uuid'];
  joinCode: Scalars['String'];
};


export type CurrentPlayerQuery = { players: Array<(
    Pick<Players, 'id' | 'client_uuid' | 'username'>
    & { game: (
      Pick<Games, 'id'>
      & { host?: Maybe<Pick<Players, 'id' | 'username'>> }
    ) }
  )> };

export type TurnFragment = Pick<Turns, 'id' | 'player_id' | 'started_at' | 'review_started_at' | 'completed_card_ids' | 'seconds_per_turn_override'>;

export type CurrentGameSubscriptionVariables = {
  joinCode: Scalars['String'];
};


export type CurrentGameSubscription = { games: Array<(
    Pick<Games, 'id' | 'join_code' | 'starting_letter' | 'seconds_per_turn' | 'num_entries_per_player' | 'num_ai_cards' | 'allow_card_skips' | 'screen_cards' | 'card_play_style' | 'state'>
    & { host?: Maybe<Pick<Players, 'id' | 'username'>>, rounds: Array<Pick<Rounds, 'id' | 'value'>>, cards: Array<Pick<Cards, 'id' | 'word' | 'player_id' | 'is_allowed' | 'is_ai'>>, players: Array<Pick<Players, 'id' | 'client_uuid' | 'username' | 'team' | 'team_sequence'>>, turns: Array<TurnFragment> }
  )> };

export type UpdateGameStateMutationVariables = {
  id: Scalars['uuid'];
  state: GameStateEnum;
};


export type UpdateGameStateMutation = { update_games_by_pk?: Maybe<Pick<Games, 'id' | 'state'>> };

export type SubmitCardsMutationVariables = {
  cards: Array<CardsInsertInput>;
};


export type SubmitCardsMutation = { insert_cards?: Maybe<{ returning: Array<Pick<Cards, 'id' | 'player_id' | 'game_id' | 'word'>> }> };

export type AcceptCardMutationVariables = {
  id: Scalars['uuid'];
};


export type AcceptCardMutation = { update_cards_by_pk?: Maybe<Pick<Cards, 'id' | 'is_allowed'>> };

export type RejectCardMutationVariables = {
  id: Scalars['uuid'];
};


export type RejectCardMutation = { update_cards_by_pk?: Maybe<Pick<Cards, 'id' | 'is_allowed'>> };

export type AiCardRatingsQueryVariables = {
  gameId: Scalars['uuid'];
};


export type AiCardRatingsQuery = { ai_card_ratings: Array<Pick<AiCardRatings, 'card_id' | 'stars'>> };

export type RateAiCardMutationVariables = {
  cardId: Scalars['uuid'];
  stars: Scalars['smallint'];
};


export type RateAiCardMutation = { insert_ai_card_ratings_one?: Maybe<Pick<AiCardRatings, 'card_id' | 'stars'>> };

export type PlayerPhrasesQueryVariables = {
  gameId: Scalars['uuid'];
};


export type PlayerPhrasesQuery = { player_phrases: Array<Pick<PlayerPhrases, 'card_id' | 'stars'>> };

export type RatePlayerPhraseMutationVariables = {
  cardId: Scalars['uuid'];
  stars: Scalars['smallint'];
};


export type RatePlayerPhraseMutation = { update_player_phrases?: Maybe<Pick<PlayerPhrasesMutationResponse, 'affected_rows'>> };

export type StartGameMutationVariables = {};


export type StartGameMutation = { insert_games_one?: Maybe<Pick<Games, 'id'>> };

export type JoinGameMutationVariables = {
  gameId: Scalars['String'];
  clientUuid: Scalars['String'];
};


export type JoinGameMutation = { joinGame?: Maybe<Pick<JoinGameOutput, 'id' | 'jwt_token'>> };

export type GameByJoinCodeQueryVariables = {
  joinCode: Scalars['String'];
};


export type GameByJoinCodeQuery = { games: Array<Pick<Games, 'id'>> };

export type GameByIdSubscriptionVariables = {
  id: Scalars['uuid'];
};


export type GameByIdSubscription = { games_by_pk?: Maybe<Pick<Games, 'id' | 'join_code'>> };

export type UpdateGameSettingsMutationVariables = {
  id: Scalars['uuid'];
  input: GamesSetInput;
};


export type UpdateGameSettingsMutation = { update_games_by_pk?: Maybe<Pick<Games, 'id' | 'join_code' | 'starting_letter' | 'seconds_per_turn' | 'num_entries_per_player' | 'num_ai_cards' | 'allow_card_skips' | 'screen_cards' | 'card_play_style'>> };

export type UpdatePlayerMutationVariables = {
  id: Scalars['uuid'];
  input: PlayersSetInput;
};


export type UpdatePlayerMutation = { update_players_by_pk?: Maybe<Pick<Players, 'id' | 'username' | 'team' | 'team_sequence'>> };

export type RemovePlayerMutationVariables = {
  id: Scalars['uuid'];
};


export type RemovePlayerMutation = { delete_players_by_pk?: Maybe<Pick<Players, 'id'>> };

export type DeleteRoundMutationVariables = {
  id: Scalars['uuid'];
  gameId: Scalars['uuid'];
  rounds: Array<RoundsInsertInput>;
};


export type DeleteRoundMutation = { delete_rounds_by_pk?: Maybe<Pick<Rounds, 'id'>>, insert_games_one?: Maybe<(
    Pick<Games, 'id'>
    & { rounds: Array<Pick<Rounds, 'id' | 'order_sequence'>> }
  )> };

export type UpdateAllRoundsMutationVariables = {
  gameId: Scalars['uuid'];
  rounds: Array<RoundsInsertInput>;
};


export type UpdateAllRoundsMutation = { insert_games_one?: Maybe<(
    Pick<Games, 'id'>
    & { rounds: Array<Pick<Rounds, 'id' | 'order_sequence'>> }
  )> };

export type AddRoundMutationVariables = {
  object: RoundsInsertInput;
};


export type AddRoundMutation = { insert_rounds_one?: Maybe<Pick<Rounds, 'id' | 'value' | 'order_sequence'>> };

export type LoadWordsMutationVariables = {
  objects: Array<CardsInsertInput>;
};


export type LoadWordsMutation = { insert_cards?: Maybe<(
    Pick<CardsMutationResponse, 'affected_rows'>
    & { returning: Array<Pick<Cards, 'id'>> }
  )> };

export type AddAiCardsMutationVariables = {
  gameId: Scalars['String'];
};


export type AddAiCardsMutation = { addAiCards?: Maybe<Pick<AddAiCardsOutput, 'added' | 'source'>> };

export type CreateTurnMutationVariables = {
  gameId: Scalars['uuid'];
  playerId: Scalars['uuid'];
  roundId: Scalars['uuid'];
};


export type CreateTurnMutation = { insert_turns_one?: Maybe<Pick<Turns, 'id' | 'game_id' | 'player_id' | 'round_id'>> };

export type StartTurnMutationVariables = {
  currentTurnId: Scalars['uuid'];
};


export type StartTurnMutation = { update_turns_by_pk?: Maybe<Pick<Turns, 'id' | 'started_at'>> };

export type EndCurrentTurnAndStartNextTurnMutationVariables = {
  currentTurnId: Scalars['uuid'];
  completedCardIds: Scalars['jsonb'];
  gameId: Scalars['uuid'];
  currentTurnScorings: Array<TurnScoringsInsertInput>;
  nextTurnplayerId: Scalars['uuid'];
  nextTurnSecondsPerTurnOverride?: Maybe<Scalars['Int']>;
  roundId?: Maybe<Scalars['uuid']>;
};


export type EndCurrentTurnAndStartNextTurnMutation = { delete_turn_scorings?: Maybe<{ returning: Array<Pick<TurnScorings, 'id'>> }>, insert_turn_scorings?: Maybe<{ returning: Array<Pick<TurnScorings, 'id'>> }>, update_turns_by_pk?: Maybe<Pick<Turns, 'id' | 'ended_at' | 'completed_card_ids'>>, insert_turns_one?: Maybe<Pick<Turns, 'id' | 'game_id' | 'player_id' | 'seconds_per_turn_override' | 'round_id'>> };

export type StartReviewMutationVariables = {
  currentTurnId: Scalars['uuid'];
};


export type StartReviewMutation = { update_turns_by_pk?: Maybe<Pick<Turns, 'id' | 'review_started_at'>> };

export type ServerTimeQueryVariables = {};


export type ServerTimeQuery = { server_time: Array<Pick<ServerTime, 'now'>> };

export type UpdateAllPlayersMutationVariables = {
  gameId: Scalars['uuid'];
  players: Array<PlayersInsertInput>;
};


export type UpdateAllPlayersMutation = { insert_games_one?: Maybe<(
    Pick<Games, 'id'>
    & { players: Array<Pick<Players, 'id' | 'game_id' | 'team' | 'team_sequence'>> }
  )> };

export const TurnFragmentDoc = gql`
    fragment Turn on turns {
  id
  player_id
  started_at
  review_started_at
  completed_card_ids
  seconds_per_turn_override
}
    `;
export const CurrentPlayerDocument = gql`
    query CurrentPlayer($clientUuid: uuid!, $joinCode: String!) {
  players(where: {client_uuid: {_eq: $clientUuid}, game: {join_code: {_eq: $joinCode}}}) {
    id
    client_uuid
    username
    game {
      id
      host {
        id
        username
      }
    }
  }
}
    `;

/**
 * __useCurrentPlayerQuery__
 *
 * To run a query within a React component, call `useCurrentPlayerQuery` and pass it any options that fit your needs.
 * When your component renders, `useCurrentPlayerQuery` returns an object from Apollo Client that contains loading, error, and data properties 
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useCurrentPlayerQuery({
 *   variables: {
 *      clientUuid: // value for 'clientUuid'
 *      joinCode: // value for 'joinCode'
 *   },
 * });
 */
export function useCurrentPlayerQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<CurrentPlayerQuery, CurrentPlayerQueryVariables>) {
        return ApolloReactHooks.useQuery<CurrentPlayerQuery, CurrentPlayerQueryVariables>(CurrentPlayerDocument, baseOptions);
      }
export function useCurrentPlayerLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<CurrentPlayerQuery, CurrentPlayerQueryVariables>) {
          return ApolloReactHooks.useLazyQuery<CurrentPlayerQuery, CurrentPlayerQueryVariables>(CurrentPlayerDocument, baseOptions);
        }
export type CurrentPlayerQueryHookResult = ReturnType<typeof useCurrentPlayerQuery>;
export type CurrentPlayerLazyQueryHookResult = ReturnType<typeof useCurrentPlayerLazyQuery>;
export type CurrentPlayerQueryResult = ApolloReactCommon.QueryResult<CurrentPlayerQuery, CurrentPlayerQueryVariables>;
export const CurrentGameDocument = gql`
    subscription CurrentGame($joinCode: String!) {
  games(where: {join_code: {_eq: $joinCode}}) {
    id
    join_code
    starting_letter
    seconds_per_turn
    num_entries_per_player
    num_ai_cards
    allow_card_skips
    screen_cards
    card_play_style
    state
    host {
      id
      username
    }
    rounds(order_by: {order_sequence: asc}) {
      id
      value
    }
    cards(where: {_or: [{is_allowed: {_is_null: true}}, {is_allowed: {_eq: true}}]}) {
      id
      word
      player_id
      is_allowed
      is_ai
    }
    players {
      id
      client_uuid
      username
      team
      team_sequence
    }
    turns(order_by: {sequential_id: asc}) {
      ...Turn
    }
  }
}
    ${TurnFragmentDoc}`;

/**
 * __useCurrentGameSubscription__
 *
 * To run a query within a React component, call `useCurrentGameSubscription` and pass it any options that fit your needs.
 * When your component renders, `useCurrentGameSubscription` returns an object from Apollo Client that contains loading, error, and data properties 
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the subscription, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useCurrentGameSubscription({
 *   variables: {
 *      joinCode: // value for 'joinCode'
 *   },
 * });
 */
export function useCurrentGameSubscription(baseOptions?: ApolloReactHooks.SubscriptionHookOptions<CurrentGameSubscription, CurrentGameSubscriptionVariables>) {
        return ApolloReactHooks.useSubscription<CurrentGameSubscription, CurrentGameSubscriptionVariables>(CurrentGameDocument, baseOptions);
      }
export type CurrentGameSubscriptionHookResult = ReturnType<typeof useCurrentGameSubscription>;
export type CurrentGameSubscriptionResult = ApolloReactCommon.SubscriptionResult<CurrentGameSubscription>;
export const UpdateGameStateDocument = gql`
    mutation UpdateGameState($id: uuid!, $state: game_state_enum!) {
  update_games_by_pk(pk_columns: {id: $id}, _set: {state: $state}) {
    id
    state
  }
}
    `;
export type UpdateGameStateMutationFn = ApolloReactCommon.MutationFunction<UpdateGameStateMutation, UpdateGameStateMutationVariables>;

/**
 * __useUpdateGameStateMutation__
 *
 * To run a mutation, you first call `useUpdateGameStateMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateGameStateMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateGameStateMutation, { data, loading, error }] = useUpdateGameStateMutation({
 *   variables: {
 *      id: // value for 'id'
 *      state: // value for 'state'
 *   },
 * });
 */
export function useUpdateGameStateMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdateGameStateMutation, UpdateGameStateMutationVariables>) {
        return ApolloReactHooks.useMutation<UpdateGameStateMutation, UpdateGameStateMutationVariables>(UpdateGameStateDocument, baseOptions);
      }
export type UpdateGameStateMutationHookResult = ReturnType<typeof useUpdateGameStateMutation>;
export type UpdateGameStateMutationResult = ApolloReactCommon.MutationResult<UpdateGameStateMutation>;
export type UpdateGameStateMutationOptions = ApolloReactCommon.BaseMutationOptions<UpdateGameStateMutation, UpdateGameStateMutationVariables>;
export const SubmitCardsDocument = gql`
    mutation SubmitCards($cards: [cards_insert_input!]!) {
  insert_cards(objects: $cards) {
    returning {
      id
      player_id
      game_id
      word
    }
  }
}
    `;
export type SubmitCardsMutationFn = ApolloReactCommon.MutationFunction<SubmitCardsMutation, SubmitCardsMutationVariables>;

/**
 * __useSubmitCardsMutation__
 *
 * To run a mutation, you first call `useSubmitCardsMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSubmitCardsMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [submitCardsMutation, { data, loading, error }] = useSubmitCardsMutation({
 *   variables: {
 *      cards: // value for 'cards'
 *   },
 * });
 */
export function useSubmitCardsMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<SubmitCardsMutation, SubmitCardsMutationVariables>) {
        return ApolloReactHooks.useMutation<SubmitCardsMutation, SubmitCardsMutationVariables>(SubmitCardsDocument, baseOptions);
      }
export type SubmitCardsMutationHookResult = ReturnType<typeof useSubmitCardsMutation>;
export type SubmitCardsMutationResult = ApolloReactCommon.MutationResult<SubmitCardsMutation>;
export type SubmitCardsMutationOptions = ApolloReactCommon.BaseMutationOptions<SubmitCardsMutation, SubmitCardsMutationVariables>;
export const AcceptCardDocument = gql`
    mutation AcceptCard($id: uuid!) {
  update_cards_by_pk(pk_columns: {id: $id}, _set: {is_allowed: true}) {
    id
    is_allowed
  }
}
    `;
export type AcceptCardMutationFn = ApolloReactCommon.MutationFunction<AcceptCardMutation, AcceptCardMutationVariables>;

/**
 * __useAcceptCardMutation__
 *
 * To run a mutation, you first call `useAcceptCardMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAcceptCardMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [acceptCardMutation, { data, loading, error }] = useAcceptCardMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useAcceptCardMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<AcceptCardMutation, AcceptCardMutationVariables>) {
        return ApolloReactHooks.useMutation<AcceptCardMutation, AcceptCardMutationVariables>(AcceptCardDocument, baseOptions);
      }
export type AcceptCardMutationHookResult = ReturnType<typeof useAcceptCardMutation>;
export type AcceptCardMutationResult = ApolloReactCommon.MutationResult<AcceptCardMutation>;
export type AcceptCardMutationOptions = ApolloReactCommon.BaseMutationOptions<AcceptCardMutation, AcceptCardMutationVariables>;
export const RejectCardDocument = gql`
    mutation RejectCard($id: uuid!) {
  update_cards_by_pk(pk_columns: {id: $id}, _set: {is_allowed: false}) {
    id
    is_allowed
  }
}
    `;
export type RejectCardMutationFn = ApolloReactCommon.MutationFunction<RejectCardMutation, RejectCardMutationVariables>;

/**
 * __useRejectCardMutation__
 *
 * To run a mutation, you first call `useRejectCardMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRejectCardMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [rejectCardMutation, { data, loading, error }] = useRejectCardMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useRejectCardMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<RejectCardMutation, RejectCardMutationVariables>) {
        return ApolloReactHooks.useMutation<RejectCardMutation, RejectCardMutationVariables>(RejectCardDocument, baseOptions);
      }
export type RejectCardMutationHookResult = ReturnType<typeof useRejectCardMutation>;
export type RejectCardMutationResult = ApolloReactCommon.MutationResult<RejectCardMutation>;
export type RejectCardMutationOptions = ApolloReactCommon.BaseMutationOptions<RejectCardMutation, RejectCardMutationVariables>;
export const AiCardRatingsDocument = gql`
    query AiCardRatings($gameId: uuid!) {
  ai_card_ratings(where: {card: {game_id: {_eq: $gameId}}}) {
    card_id
    stars
  }
}
    `;

/**
 * __useAiCardRatingsQuery__
 *
 * To run a query within a React component, call `useAiCardRatingsQuery` and pass it any options that fit your needs.
 * When your component renders, `useAiCardRatingsQuery` returns an object from Apollo Client that contains loading, error, and data properties 
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAiCardRatingsQuery({
 *   variables: {
 *      gameId: // value for 'gameId'
 *   },
 * });
 */
export function useAiCardRatingsQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<AiCardRatingsQuery, AiCardRatingsQueryVariables>) {
        return ApolloReactHooks.useQuery<AiCardRatingsQuery, AiCardRatingsQueryVariables>(AiCardRatingsDocument, baseOptions);
      }
export function useAiCardRatingsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<AiCardRatingsQuery, AiCardRatingsQueryVariables>) {
          return ApolloReactHooks.useLazyQuery<AiCardRatingsQuery, AiCardRatingsQueryVariables>(AiCardRatingsDocument, baseOptions);
        }
export type AiCardRatingsQueryHookResult = ReturnType<typeof useAiCardRatingsQuery>;
export type AiCardRatingsLazyQueryHookResult = ReturnType<typeof useAiCardRatingsLazyQuery>;
export type AiCardRatingsQueryResult = ApolloReactCommon.QueryResult<AiCardRatingsQuery, AiCardRatingsQueryVariables>;
export const RateAiCardDocument = gql`
    mutation RateAiCard($cardId: uuid!, $stars: smallint!) {
  insert_ai_card_ratings_one(object: {card_id: $cardId, stars: $stars}, on_conflict: {constraint: ai_card_ratings_card_id_key, update_columns: [stars]}) {
    card_id
    stars
  }
}
    `;
export type RateAiCardMutationFn = ApolloReactCommon.MutationFunction<RateAiCardMutation, RateAiCardMutationVariables>;

/**
 * __useRateAiCardMutation__
 *
 * To run a mutation, you first call `useRateAiCardMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRateAiCardMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [rateAiCardMutation, { data, loading, error }] = useRateAiCardMutation({
 *   variables: {
 *      cardId: // value for 'cardId'
 *      stars: // value for 'stars'
 *   },
 * });
 */
export function useRateAiCardMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<RateAiCardMutation, RateAiCardMutationVariables>) {
        return ApolloReactHooks.useMutation<RateAiCardMutation, RateAiCardMutationVariables>(RateAiCardDocument, baseOptions);
      }
export type RateAiCardMutationHookResult = ReturnType<typeof useRateAiCardMutation>;
export type RateAiCardMutationResult = ApolloReactCommon.MutationResult<RateAiCardMutation>;
export type RateAiCardMutationOptions = ApolloReactCommon.BaseMutationOptions<RateAiCardMutation, RateAiCardMutationVariables>;
export const PlayerPhrasesDocument = gql`
    query PlayerPhrases($gameId: uuid!) {
  player_phrases(where: {card: {game_id: {_eq: $gameId}}}) {
    card_id
    stars
  }
}
    `;

/**
 * __usePlayerPhrasesQuery__
 *
 * To run a query within a React component, call `usePlayerPhrasesQuery` and pass it any options that fit your needs.
 * When your component renders, `usePlayerPhrasesQuery` returns an object from Apollo Client that contains loading, error, and data properties 
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = usePlayerPhrasesQuery({
 *   variables: {
 *      gameId: // value for 'gameId'
 *   },
 * });
 */
export function usePlayerPhrasesQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<PlayerPhrasesQuery, PlayerPhrasesQueryVariables>) {
        return ApolloReactHooks.useQuery<PlayerPhrasesQuery, PlayerPhrasesQueryVariables>(PlayerPhrasesDocument, baseOptions);
      }
export function usePlayerPhrasesLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<PlayerPhrasesQuery, PlayerPhrasesQueryVariables>) {
          return ApolloReactHooks.useLazyQuery<PlayerPhrasesQuery, PlayerPhrasesQueryVariables>(PlayerPhrasesDocument, baseOptions);
        }
export type PlayerPhrasesQueryHookResult = ReturnType<typeof usePlayerPhrasesQuery>;
export type PlayerPhrasesLazyQueryHookResult = ReturnType<typeof usePlayerPhrasesLazyQuery>;
export type PlayerPhrasesQueryResult = ApolloReactCommon.QueryResult<PlayerPhrasesQuery, PlayerPhrasesQueryVariables>;
export const RatePlayerPhraseDocument = gql`
    mutation RatePlayerPhrase($cardId: uuid!, $stars: smallint!) {
  update_player_phrases(where: {card_id: {_eq: $cardId}}, _set: {stars: $stars}) {
    affected_rows
  }
}
    `;
export type RatePlayerPhraseMutationFn = ApolloReactCommon.MutationFunction<RatePlayerPhraseMutation, RatePlayerPhraseMutationVariables>;

/**
 * __useRatePlayerPhraseMutation__
 *
 * To run a mutation, you first call `useRatePlayerPhraseMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRatePlayerPhraseMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [ratePlayerPhraseMutation, { data, loading, error }] = useRatePlayerPhraseMutation({
 *   variables: {
 *      cardId: // value for 'cardId'
 *      stars: // value for 'stars'
 *   },
 * });
 */
export function useRatePlayerPhraseMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<RatePlayerPhraseMutation, RatePlayerPhraseMutationVariables>) {
        return ApolloReactHooks.useMutation<RatePlayerPhraseMutation, RatePlayerPhraseMutationVariables>(RatePlayerPhraseDocument, baseOptions);
      }
export type RatePlayerPhraseMutationHookResult = ReturnType<typeof useRatePlayerPhraseMutation>;
export type RatePlayerPhraseMutationResult = ApolloReactCommon.MutationResult<RatePlayerPhraseMutation>;
export type RatePlayerPhraseMutationOptions = ApolloReactCommon.BaseMutationOptions<RatePlayerPhraseMutation, RatePlayerPhraseMutationVariables>;
export const StartGameDocument = gql`
    mutation StartGame {
  insert_games_one(object: {}) {
    id
  }
}
    `;
export type StartGameMutationFn = ApolloReactCommon.MutationFunction<StartGameMutation, StartGameMutationVariables>;

/**
 * __useStartGameMutation__
 *
 * To run a mutation, you first call `useStartGameMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useStartGameMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [startGameMutation, { data, loading, error }] = useStartGameMutation({
 *   variables: {
 *   },
 * });
 */
export function useStartGameMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<StartGameMutation, StartGameMutationVariables>) {
        return ApolloReactHooks.useMutation<StartGameMutation, StartGameMutationVariables>(StartGameDocument, baseOptions);
      }
export type StartGameMutationHookResult = ReturnType<typeof useStartGameMutation>;
export type StartGameMutationResult = ApolloReactCommon.MutationResult<StartGameMutation>;
export type StartGameMutationOptions = ApolloReactCommon.BaseMutationOptions<StartGameMutation, StartGameMutationVariables>;
export const JoinGameDocument = gql`
    mutation JoinGame($gameId: String!, $clientUuid: String!) {
  joinGame(gameId: $gameId, clientUuid: $clientUuid) {
    id
    jwt_token
  }
}
    `;
export type JoinGameMutationFn = ApolloReactCommon.MutationFunction<JoinGameMutation, JoinGameMutationVariables>;

/**
 * __useJoinGameMutation__
 *
 * To run a mutation, you first call `useJoinGameMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useJoinGameMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [joinGameMutation, { data, loading, error }] = useJoinGameMutation({
 *   variables: {
 *      gameId: // value for 'gameId'
 *      clientUuid: // value for 'clientUuid'
 *   },
 * });
 */
export function useJoinGameMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<JoinGameMutation, JoinGameMutationVariables>) {
        return ApolloReactHooks.useMutation<JoinGameMutation, JoinGameMutationVariables>(JoinGameDocument, baseOptions);
      }
export type JoinGameMutationHookResult = ReturnType<typeof useJoinGameMutation>;
export type JoinGameMutationResult = ApolloReactCommon.MutationResult<JoinGameMutation>;
export type JoinGameMutationOptions = ApolloReactCommon.BaseMutationOptions<JoinGameMutation, JoinGameMutationVariables>;
export const GameByJoinCodeDocument = gql`
    query GameByJoinCode($joinCode: String!) {
  games(where: {join_code: {_eq: $joinCode}}) {
    id
  }
}
    `;

/**
 * __useGameByJoinCodeQuery__
 *
 * To run a query within a React component, call `useGameByJoinCodeQuery` and pass it any options that fit your needs.
 * When your component renders, `useGameByJoinCodeQuery` returns an object from Apollo Client that contains loading, error, and data properties 
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGameByJoinCodeQuery({
 *   variables: {
 *      joinCode: // value for 'joinCode'
 *   },
 * });
 */
export function useGameByJoinCodeQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<GameByJoinCodeQuery, GameByJoinCodeQueryVariables>) {
        return ApolloReactHooks.useQuery<GameByJoinCodeQuery, GameByJoinCodeQueryVariables>(GameByJoinCodeDocument, baseOptions);
      }
export function useGameByJoinCodeLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<GameByJoinCodeQuery, GameByJoinCodeQueryVariables>) {
          return ApolloReactHooks.useLazyQuery<GameByJoinCodeQuery, GameByJoinCodeQueryVariables>(GameByJoinCodeDocument, baseOptions);
        }
export type GameByJoinCodeQueryHookResult = ReturnType<typeof useGameByJoinCodeQuery>;
export type GameByJoinCodeLazyQueryHookResult = ReturnType<typeof useGameByJoinCodeLazyQuery>;
export type GameByJoinCodeQueryResult = ApolloReactCommon.QueryResult<GameByJoinCodeQuery, GameByJoinCodeQueryVariables>;
export const GameByIdDocument = gql`
    subscription GameById($id: uuid!) {
  games_by_pk(id: $id) {
    id
    join_code
  }
}
    `;

/**
 * __useGameByIdSubscription__
 *
 * To run a query within a React component, call `useGameByIdSubscription` and pass it any options that fit your needs.
 * When your component renders, `useGameByIdSubscription` returns an object from Apollo Client that contains loading, error, and data properties 
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the subscription, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGameByIdSubscription({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useGameByIdSubscription(baseOptions?: ApolloReactHooks.SubscriptionHookOptions<GameByIdSubscription, GameByIdSubscriptionVariables>) {
        return ApolloReactHooks.useSubscription<GameByIdSubscription, GameByIdSubscriptionVariables>(GameByIdDocument, baseOptions);
      }
export type GameByIdSubscriptionHookResult = ReturnType<typeof useGameByIdSubscription>;
export type GameByIdSubscriptionResult = ApolloReactCommon.SubscriptionResult<GameByIdSubscription>;
export const UpdateGameSettingsDocument = gql`
    mutation UpdateGameSettings($id: uuid!, $input: games_set_input!) {
  update_games_by_pk(pk_columns: {id: $id}, _set: $input) {
    id
    join_code
    starting_letter
    seconds_per_turn
    num_entries_per_player
    num_ai_cards
    allow_card_skips
    screen_cards
    card_play_style
  }
}
    `;
export type UpdateGameSettingsMutationFn = ApolloReactCommon.MutationFunction<UpdateGameSettingsMutation, UpdateGameSettingsMutationVariables>;

/**
 * __useUpdateGameSettingsMutation__
 *
 * To run a mutation, you first call `useUpdateGameSettingsMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateGameSettingsMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateGameSettingsMutation, { data, loading, error }] = useUpdateGameSettingsMutation({
 *   variables: {
 *      id: // value for 'id'
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUpdateGameSettingsMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdateGameSettingsMutation, UpdateGameSettingsMutationVariables>) {
        return ApolloReactHooks.useMutation<UpdateGameSettingsMutation, UpdateGameSettingsMutationVariables>(UpdateGameSettingsDocument, baseOptions);
      }
export type UpdateGameSettingsMutationHookResult = ReturnType<typeof useUpdateGameSettingsMutation>;
export type UpdateGameSettingsMutationResult = ApolloReactCommon.MutationResult<UpdateGameSettingsMutation>;
export type UpdateGameSettingsMutationOptions = ApolloReactCommon.BaseMutationOptions<UpdateGameSettingsMutation, UpdateGameSettingsMutationVariables>;
export const UpdatePlayerDocument = gql`
    mutation UpdatePlayer($id: uuid!, $input: players_set_input!) {
  update_players_by_pk(pk_columns: {id: $id}, _set: $input) {
    id
    username
    team
    team_sequence
  }
}
    `;
export type UpdatePlayerMutationFn = ApolloReactCommon.MutationFunction<UpdatePlayerMutation, UpdatePlayerMutationVariables>;

/**
 * __useUpdatePlayerMutation__
 *
 * To run a mutation, you first call `useUpdatePlayerMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdatePlayerMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updatePlayerMutation, { data, loading, error }] = useUpdatePlayerMutation({
 *   variables: {
 *      id: // value for 'id'
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUpdatePlayerMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdatePlayerMutation, UpdatePlayerMutationVariables>) {
        return ApolloReactHooks.useMutation<UpdatePlayerMutation, UpdatePlayerMutationVariables>(UpdatePlayerDocument, baseOptions);
      }
export type UpdatePlayerMutationHookResult = ReturnType<typeof useUpdatePlayerMutation>;
export type UpdatePlayerMutationResult = ApolloReactCommon.MutationResult<UpdatePlayerMutation>;
export type UpdatePlayerMutationOptions = ApolloReactCommon.BaseMutationOptions<UpdatePlayerMutation, UpdatePlayerMutationVariables>;
export const RemovePlayerDocument = gql`
    mutation RemovePlayer($id: uuid!) {
  delete_players_by_pk(id: $id) {
    id
  }
}
    `;
export type RemovePlayerMutationFn = ApolloReactCommon.MutationFunction<RemovePlayerMutation, RemovePlayerMutationVariables>;

/**
 * __useRemovePlayerMutation__
 *
 * To run a mutation, you first call `useRemovePlayerMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRemovePlayerMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [removePlayerMutation, { data, loading, error }] = useRemovePlayerMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useRemovePlayerMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<RemovePlayerMutation, RemovePlayerMutationVariables>) {
        return ApolloReactHooks.useMutation<RemovePlayerMutation, RemovePlayerMutationVariables>(RemovePlayerDocument, baseOptions);
      }
export type RemovePlayerMutationHookResult = ReturnType<typeof useRemovePlayerMutation>;
export type RemovePlayerMutationResult = ApolloReactCommon.MutationResult<RemovePlayerMutation>;
export type RemovePlayerMutationOptions = ApolloReactCommon.BaseMutationOptions<RemovePlayerMutation, RemovePlayerMutationVariables>;
export const DeleteRoundDocument = gql`
    mutation DeleteRound($id: uuid!, $gameId: uuid!, $rounds: [rounds_insert_input!]!) {
  delete_rounds_by_pk(id: $id) {
    id
  }
  insert_games_one(object: {id: $gameId, rounds: {data: $rounds, on_conflict: {constraint: rounds_pkey, update_columns: [order_sequence]}}}, on_conflict: {constraint: games_pkey, update_columns: [id]}) {
    id
    rounds {
      id
      order_sequence
    }
  }
}
    `;
export type DeleteRoundMutationFn = ApolloReactCommon.MutationFunction<DeleteRoundMutation, DeleteRoundMutationVariables>;

/**
 * __useDeleteRoundMutation__
 *
 * To run a mutation, you first call `useDeleteRoundMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteRoundMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteRoundMutation, { data, loading, error }] = useDeleteRoundMutation({
 *   variables: {
 *      id: // value for 'id'
 *      gameId: // value for 'gameId'
 *      rounds: // value for 'rounds'
 *   },
 * });
 */
export function useDeleteRoundMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<DeleteRoundMutation, DeleteRoundMutationVariables>) {
        return ApolloReactHooks.useMutation<DeleteRoundMutation, DeleteRoundMutationVariables>(DeleteRoundDocument, baseOptions);
      }
export type DeleteRoundMutationHookResult = ReturnType<typeof useDeleteRoundMutation>;
export type DeleteRoundMutationResult = ApolloReactCommon.MutationResult<DeleteRoundMutation>;
export type DeleteRoundMutationOptions = ApolloReactCommon.BaseMutationOptions<DeleteRoundMutation, DeleteRoundMutationVariables>;
export const UpdateAllRoundsDocument = gql`
    mutation UpdateAllRounds($gameId: uuid!, $rounds: [rounds_insert_input!]!) {
  insert_games_one(object: {id: $gameId, rounds: {data: $rounds, on_conflict: {constraint: rounds_pkey, update_columns: [order_sequence]}}}, on_conflict: {constraint: games_pkey, update_columns: [id]}) {
    id
    rounds {
      id
      order_sequence
    }
  }
}
    `;
export type UpdateAllRoundsMutationFn = ApolloReactCommon.MutationFunction<UpdateAllRoundsMutation, UpdateAllRoundsMutationVariables>;

/**
 * __useUpdateAllRoundsMutation__
 *
 * To run a mutation, you first call `useUpdateAllRoundsMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateAllRoundsMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateAllRoundsMutation, { data, loading, error }] = useUpdateAllRoundsMutation({
 *   variables: {
 *      gameId: // value for 'gameId'
 *      rounds: // value for 'rounds'
 *   },
 * });
 */
export function useUpdateAllRoundsMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdateAllRoundsMutation, UpdateAllRoundsMutationVariables>) {
        return ApolloReactHooks.useMutation<UpdateAllRoundsMutation, UpdateAllRoundsMutationVariables>(UpdateAllRoundsDocument, baseOptions);
      }
export type UpdateAllRoundsMutationHookResult = ReturnType<typeof useUpdateAllRoundsMutation>;
export type UpdateAllRoundsMutationResult = ApolloReactCommon.MutationResult<UpdateAllRoundsMutation>;
export type UpdateAllRoundsMutationOptions = ApolloReactCommon.BaseMutationOptions<UpdateAllRoundsMutation, UpdateAllRoundsMutationVariables>;
export const AddRoundDocument = gql`
    mutation AddRound($object: rounds_insert_input!) {
  insert_rounds_one(object: $object) {
    id
    value
    order_sequence
  }
}
    `;
export type AddRoundMutationFn = ApolloReactCommon.MutationFunction<AddRoundMutation, AddRoundMutationVariables>;

/**
 * __useAddRoundMutation__
 *
 * To run a mutation, you first call `useAddRoundMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAddRoundMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [addRoundMutation, { data, loading, error }] = useAddRoundMutation({
 *   variables: {
 *      object: // value for 'object'
 *   },
 * });
 */
export function useAddRoundMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<AddRoundMutation, AddRoundMutationVariables>) {
        return ApolloReactHooks.useMutation<AddRoundMutation, AddRoundMutationVariables>(AddRoundDocument, baseOptions);
      }
export type AddRoundMutationHookResult = ReturnType<typeof useAddRoundMutation>;
export type AddRoundMutationResult = ApolloReactCommon.MutationResult<AddRoundMutation>;
export type AddRoundMutationOptions = ApolloReactCommon.BaseMutationOptions<AddRoundMutation, AddRoundMutationVariables>;
export const LoadWordsDocument = gql`
    mutation LoadWords($objects: [cards_insert_input!]!) {
  insert_cards(objects: $objects) {
    returning {
      id
    }
    affected_rows
  }
}
    `;
export type LoadWordsMutationFn = ApolloReactCommon.MutationFunction<LoadWordsMutation, LoadWordsMutationVariables>;

/**
 * __useLoadWordsMutation__
 *
 * To run a mutation, you first call `useLoadWordsMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useLoadWordsMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [loadWordsMutation, { data, loading, error }] = useLoadWordsMutation({
 *   variables: {
 *      objects: // value for 'objects'
 *   },
 * });
 */
export function useLoadWordsMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<LoadWordsMutation, LoadWordsMutationVariables>) {
        return ApolloReactHooks.useMutation<LoadWordsMutation, LoadWordsMutationVariables>(LoadWordsDocument, baseOptions);
      }
export type LoadWordsMutationHookResult = ReturnType<typeof useLoadWordsMutation>;
export type LoadWordsMutationResult = ApolloReactCommon.MutationResult<LoadWordsMutation>;
export type LoadWordsMutationOptions = ApolloReactCommon.BaseMutationOptions<LoadWordsMutation, LoadWordsMutationVariables>;
export const AddAiCardsDocument = gql`
    mutation AddAiCards($gameId: String!) {
  addAiCards(gameId: $gameId) {
    added
    source
  }
}
    `;
export type AddAiCardsMutationFn = ApolloReactCommon.MutationFunction<AddAiCardsMutation, AddAiCardsMutationVariables>;

/**
 * __useAddAiCardsMutation__
 *
 * To run a mutation, you first call `useAddAiCardsMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAddAiCardsMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [addAiCardsMutation, { data, loading, error }] = useAddAiCardsMutation({
 *   variables: {
 *      gameId: // value for 'gameId'
 *   },
 * });
 */
export function useAddAiCardsMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<AddAiCardsMutation, AddAiCardsMutationVariables>) {
        return ApolloReactHooks.useMutation<AddAiCardsMutation, AddAiCardsMutationVariables>(AddAiCardsDocument, baseOptions);
      }
export type AddAiCardsMutationHookResult = ReturnType<typeof useAddAiCardsMutation>;
export type AddAiCardsMutationResult = ApolloReactCommon.MutationResult<AddAiCardsMutation>;
export type AddAiCardsMutationOptions = ApolloReactCommon.BaseMutationOptions<AddAiCardsMutation, AddAiCardsMutationVariables>;
export const CreateTurnDocument = gql`
    mutation CreateTurn($gameId: uuid!, $playerId: uuid!, $roundId: uuid!) {
  insert_turns_one(object: {game_id: $gameId, player_id: $playerId, round_id: $roundId}) {
    id
    game_id
    player_id
    round_id
  }
}
    `;
export type CreateTurnMutationFn = ApolloReactCommon.MutationFunction<CreateTurnMutation, CreateTurnMutationVariables>;

/**
 * __useCreateTurnMutation__
 *
 * To run a mutation, you first call `useCreateTurnMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateTurnMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createTurnMutation, { data, loading, error }] = useCreateTurnMutation({
 *   variables: {
 *      gameId: // value for 'gameId'
 *      playerId: // value for 'playerId'
 *      roundId: // value for 'roundId'
 *   },
 * });
 */
export function useCreateTurnMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<CreateTurnMutation, CreateTurnMutationVariables>) {
        return ApolloReactHooks.useMutation<CreateTurnMutation, CreateTurnMutationVariables>(CreateTurnDocument, baseOptions);
      }
export type CreateTurnMutationHookResult = ReturnType<typeof useCreateTurnMutation>;
export type CreateTurnMutationResult = ApolloReactCommon.MutationResult<CreateTurnMutation>;
export type CreateTurnMutationOptions = ApolloReactCommon.BaseMutationOptions<CreateTurnMutation, CreateTurnMutationVariables>;
export const StartTurnDocument = gql`
    mutation StartTurn($currentTurnId: uuid!) {
  update_turns_by_pk(pk_columns: {id: $currentTurnId}, _set: {started_at: "now()"}) {
    id
    started_at
  }
}
    `;
export type StartTurnMutationFn = ApolloReactCommon.MutationFunction<StartTurnMutation, StartTurnMutationVariables>;

/**
 * __useStartTurnMutation__
 *
 * To run a mutation, you first call `useStartTurnMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useStartTurnMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [startTurnMutation, { data, loading, error }] = useStartTurnMutation({
 *   variables: {
 *      currentTurnId: // value for 'currentTurnId'
 *   },
 * });
 */
export function useStartTurnMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<StartTurnMutation, StartTurnMutationVariables>) {
        return ApolloReactHooks.useMutation<StartTurnMutation, StartTurnMutationVariables>(StartTurnDocument, baseOptions);
      }
export type StartTurnMutationHookResult = ReturnType<typeof useStartTurnMutation>;
export type StartTurnMutationResult = ApolloReactCommon.MutationResult<StartTurnMutation>;
export type StartTurnMutationOptions = ApolloReactCommon.BaseMutationOptions<StartTurnMutation, StartTurnMutationVariables>;
export const EndCurrentTurnAndStartNextTurnDocument = gql`
    mutation EndCurrentTurnAndStartNextTurn($currentTurnId: uuid!, $completedCardIds: jsonb!, $gameId: uuid!, $currentTurnScorings: [turn_scorings_insert_input!]!, $nextTurnplayerId: uuid!, $nextTurnSecondsPerTurnOverride: Int, $roundId: uuid) {
  delete_turn_scorings(where: {turn_id: {_eq: $currentTurnId}}) {
    returning {
      id
    }
  }
  insert_turn_scorings(objects: $currentTurnScorings) {
    returning {
      id
    }
  }
  update_turns_by_pk(pk_columns: {id: $currentTurnId}, _set: {ended_at: "now()", completed_card_ids: $completedCardIds}) {
    id
    ended_at
    completed_card_ids
  }
  insert_turns_one(object: {game_id: $gameId, player_id: $nextTurnplayerId, seconds_per_turn_override: $nextTurnSecondsPerTurnOverride, round_id: $roundId}) {
    id
    game_id
    player_id
    seconds_per_turn_override
    round_id
  }
}
    `;
export type EndCurrentTurnAndStartNextTurnMutationFn = ApolloReactCommon.MutationFunction<EndCurrentTurnAndStartNextTurnMutation, EndCurrentTurnAndStartNextTurnMutationVariables>;

/**
 * __useEndCurrentTurnAndStartNextTurnMutation__
 *
 * To run a mutation, you first call `useEndCurrentTurnAndStartNextTurnMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useEndCurrentTurnAndStartNextTurnMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [endCurrentTurnAndStartNextTurnMutation, { data, loading, error }] = useEndCurrentTurnAndStartNextTurnMutation({
 *   variables: {
 *      currentTurnId: // value for 'currentTurnId'
 *      completedCardIds: // value for 'completedCardIds'
 *      gameId: // value for 'gameId'
 *      currentTurnScorings: // value for 'currentTurnScorings'
 *      nextTurnplayerId: // value for 'nextTurnplayerId'
 *      nextTurnSecondsPerTurnOverride: // value for 'nextTurnSecondsPerTurnOverride'
 *      roundId: // value for 'roundId'
 *   },
 * });
 */
export function useEndCurrentTurnAndStartNextTurnMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<EndCurrentTurnAndStartNextTurnMutation, EndCurrentTurnAndStartNextTurnMutationVariables>) {
        return ApolloReactHooks.useMutation<EndCurrentTurnAndStartNextTurnMutation, EndCurrentTurnAndStartNextTurnMutationVariables>(EndCurrentTurnAndStartNextTurnDocument, baseOptions);
      }
export type EndCurrentTurnAndStartNextTurnMutationHookResult = ReturnType<typeof useEndCurrentTurnAndStartNextTurnMutation>;
export type EndCurrentTurnAndStartNextTurnMutationResult = ApolloReactCommon.MutationResult<EndCurrentTurnAndStartNextTurnMutation>;
export type EndCurrentTurnAndStartNextTurnMutationOptions = ApolloReactCommon.BaseMutationOptions<EndCurrentTurnAndStartNextTurnMutation, EndCurrentTurnAndStartNextTurnMutationVariables>;
export const StartReviewDocument = gql`
    mutation StartReview($currentTurnId: uuid!) {
  update_turns_by_pk(pk_columns: {id: $currentTurnId}, _set: {review_started_at: "now()"}) {
    id
    review_started_at
  }
}
    `;
export type StartReviewMutationFn = ApolloReactCommon.MutationFunction<StartReviewMutation, StartReviewMutationVariables>;

/**
 * __useStartReviewMutation__
 *
 * To run a mutation, you first call `useStartReviewMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useStartReviewMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [startReviewMutation, { data, loading, error }] = useStartReviewMutation({
 *   variables: {
 *      currentTurnId: // value for 'currentTurnId'
 *   },
 * });
 */
export function useStartReviewMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<StartReviewMutation, StartReviewMutationVariables>) {
        return ApolloReactHooks.useMutation<StartReviewMutation, StartReviewMutationVariables>(StartReviewDocument, baseOptions);
      }
export type StartReviewMutationHookResult = ReturnType<typeof useStartReviewMutation>;
export type StartReviewMutationResult = ApolloReactCommon.MutationResult<StartReviewMutation>;
export type StartReviewMutationOptions = ApolloReactCommon.BaseMutationOptions<StartReviewMutation, StartReviewMutationVariables>;
export const ServerTimeDocument = gql`
    query ServerTime {
  server_time {
    now
  }
}
    `;

/**
 * __useServerTimeQuery__
 *
 * To run a query within a React component, call `useServerTimeQuery` and pass it any options that fit your needs.
 * When your component renders, `useServerTimeQuery` returns an object from Apollo Client that contains loading, error, and data properties 
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useServerTimeQuery({
 *   variables: {
 *   },
 * });
 */
export function useServerTimeQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<ServerTimeQuery, ServerTimeQueryVariables>) {
        return ApolloReactHooks.useQuery<ServerTimeQuery, ServerTimeQueryVariables>(ServerTimeDocument, baseOptions);
      }
export function useServerTimeLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<ServerTimeQuery, ServerTimeQueryVariables>) {
          return ApolloReactHooks.useLazyQuery<ServerTimeQuery, ServerTimeQueryVariables>(ServerTimeDocument, baseOptions);
        }
export type ServerTimeQueryHookResult = ReturnType<typeof useServerTimeQuery>;
export type ServerTimeLazyQueryHookResult = ReturnType<typeof useServerTimeLazyQuery>;
export type ServerTimeQueryResult = ApolloReactCommon.QueryResult<ServerTimeQuery, ServerTimeQueryVariables>;
export const UpdateAllPlayersDocument = gql`
    mutation UpdateAllPlayers($gameId: uuid!, $players: [players_insert_input!]!) {
  insert_games_one(object: {id: $gameId, players: {data: $players, on_conflict: {constraint: players_pkey, update_columns: [team, team_sequence]}}}, on_conflict: {constraint: games_pkey, update_columns: [id]}) {
    id
    players {
      id
      game_id
      team
      team_sequence
    }
  }
}
    `;
export type UpdateAllPlayersMutationFn = ApolloReactCommon.MutationFunction<UpdateAllPlayersMutation, UpdateAllPlayersMutationVariables>;

/**
 * __useUpdateAllPlayersMutation__
 *
 * To run a mutation, you first call `useUpdateAllPlayersMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateAllPlayersMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateAllPlayersMutation, { data, loading, error }] = useUpdateAllPlayersMutation({
 *   variables: {
 *      gameId: // value for 'gameId'
 *      players: // value for 'players'
 *   },
 * });
 */
export function useUpdateAllPlayersMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdateAllPlayersMutation, UpdateAllPlayersMutationVariables>) {
        return ApolloReactHooks.useMutation<UpdateAllPlayersMutation, UpdateAllPlayersMutationVariables>(UpdateAllPlayersDocument, baseOptions);
      }
export type UpdateAllPlayersMutationHookResult = ReturnType<typeof useUpdateAllPlayersMutation>;
export type UpdateAllPlayersMutationResult = ApolloReactCommon.MutationResult<UpdateAllPlayersMutation>;
export type UpdateAllPlayersMutationOptions = ApolloReactCommon.BaseMutationOptions<UpdateAllPlayersMutation, UpdateAllPlayersMutationVariables>;