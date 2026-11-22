import type { CodegenConfig } from "@graphql-codegen/cli";

/**
 * Types are generated from the local schema snapshot.
 * Refresh it with `npm run schema:fetch`, then run `npm run codegen`.
 */
const config: CodegenConfig = {
  schema: "src/lib/graphql/schema.graphql",
  documents: [
    "src/features/**/*.ts",
    "src/features/**/*.tsx",
    "src/lib/store/queries.ts",
  ],
  ignoreNoDocuments: true,
  generates: {
    "src/lib/graphql/generated/": {
      preset: "client",
      presetConfig: { fragmentMasking: false },
      config: {
        onlyOperationTypes: true,
        enumsAsTypes: true,
        useTypeImports: true,
      },
    },
    // Interface/union map required by Apollo's InMemoryCache.
    "src/lib/graphql/generated/possible-types.ts": {
      plugins: ["fragment-matcher"],
    },
  },
};

export default config;
