import type { CodegenConfig } from "@graphql-codegen/cli";

/**
 * Types are generated from the local schema snapshot.
 * Refresh it with `npm run schema:fetch`, then run `npm run codegen`.
 */
const config: CodegenConfig = {
  schema: "src/lib/graphql/schema.graphql",
  documents: ["src/features/**/*.ts", "src/features/**/*.tsx"],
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
  },
};

export default config;
