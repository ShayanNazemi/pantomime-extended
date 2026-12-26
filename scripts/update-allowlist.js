#!/usr/bin/env node
// Online, the backend only accepts the queries the game itself uses. This
// writes that list from the .graphql files. Run it after changing one of them.
//
//   node scripts/update-allowlist.js          write the list
//   node scripts/update-allowlist.js --check  only check that it's up to date
const fs = require("fs")
const path = require("path")

const ROOT = path.join(__dirname, "..")
const OUTPUT = path.join(ROOT, "graphql-server/metadata/query_collections.yaml")
const { parse, print } = require(`${ROOT}/actions-server/node_modules/graphql`)

// The other queries in actions-server run as admin, which needs no list.
const SERVER_QUERIES = ["StartGame", "GameById", "BecomeHost"]

function graphqlFiles(directory) {
  return fs
    .readdirSync(directory, { withFileTypes: true })
    .flatMap((entry) => {
      const file = path.join(directory, entry.name)
      return entry.isDirectory()
        ? graphqlFiles(file)
        : file.endsWith(".graphql")
        ? [file]
        : []
    })
    .sort()
}

const definitionsIn = (directory) =>
  graphqlFiles(path.join(ROOT, directory)).flatMap(
    (file) => parse(fs.readFileSync(file, "utf8")).definitions
  )

// The app sends an operation followed by the fragments it uses.
function withFragments(operation, definitions) {
  const text = print(operation)
  const fragments = definitions.filter(
    (definition) =>
      definition.kind === "FragmentDefinition" &&
      text.includes(`...${definition.name.value}`)
  )
  return [text, ...fragments.map(print)].join("\n")
}

function queries(directory, prefix, isIncluded) {
  const definitions = definitionsIn(directory)
  return definitions
    .filter(
      (definition) =>
        definition.kind === "OperationDefinition" &&
        isIncluded(definition.name.value)
    )
    .map((operation) => ({
      name: `${prefix}${operation.name.value}`,
      query: withFragments(operation, definitions),
    }))
}

const yaml =
  "# Written by scripts/update-allowlist.js. Don't edit it by hand.\n" +
  "- name: allowed-queries\n  definition:\n    queries:\n" +
  [
    ...queries("app/src", "App", () => true),
    ...queries("actions-server/src", "Server", (name) =>
      SERVER_QUERIES.includes(name)
    ),
  ]
    .map(
      ({ name, query }) =>
        `    - name: ${name}\n      query: |\n` +
        query.trim().replace(/^(?=.)/gm, "        ")
    )
    .join("\n") +
  "\n"

if (process.argv.includes("--check")) {
  if (fs.readFileSync(OUTPUT, "utf8") !== yaml) {
    console.error("Out of date. Run: node scripts/update-allowlist.js")
    process.exitCode = 1
  }
} else {
  fs.writeFileSync(OUTPUT, yaml)
}
