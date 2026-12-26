FROM hasura/graphql-engine:v2.51.11-ce.cli-migrations-v2

COPY graphql-server/migrations /hasura-migrations
COPY graphql-server/metadata /hasura-metadata

CMD graphql-engine \
    --database-url $DATABASE_URL \
    serve \
    --server-port $PORT \
    --enabled-log-types "startup,http-log,webhook-log,websocket-log,query-log" \
    --unauthorized-role "anonymous"
