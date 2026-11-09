/**
 * Downloads the Magento GraphQL schema into src/lib/graphql/schema.graphql.
 *
 * Patches a known Magento issue: some types are referenced as interfaces
 * (e.g. CartAddressInterface) but introspected as OBJECT, which graphql-js rejects.
 * Such types are converted to INTERFACE with their implementers as possibleTypes.
 */
import { writeFileSync } from "node:fs";
import nextEnv from "@next/env";
import { buildClientSchema, getIntrospectionQuery, printSchema } from "graphql";

nextEnv.loadEnvConfig(process.cwd());

const url = process.env.MAGENTO_GRAPHQL_URL;
if (!url) throw new Error("MAGENTO_GRAPHQL_URL is not set");

const response = await fetch(url, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ query: getIntrospectionQuery() }),
});
if (!response.ok) throw new Error(`Schema request failed: ${response.status}`);

const { data, errors } = await response.json();
if (errors?.length) throw new Error(errors[0].message);

const types = data.__schema.types;
const byName = new Map(types.map((type) => [type.name, type]));

for (const type of types) {
  for (const ref of type.interfaces ?? []) {
    const target = byName.get(ref.name);
    if (!target || target.kind === "INTERFACE") continue;

    console.warn(`Patching ${target.name}: ${target.kind} -> INTERFACE`);
    target.kind = "INTERFACE";
    target.interfaces = [];
    target.possibleTypes = types
      .filter((t) => t.interfaces?.some((i) => i.name === target.name))
      .map((t) => ({ kind: t.kind, name: t.name, ofType: null }));
  }
}

const output = "src/lib/graphql/schema.graphql";
writeFileSync(output, printSchema(buildClientSchema(data)) + "\n");
console.log(`Schema written to ${output}`);
