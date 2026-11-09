import { cacheLife, cacheTag } from "next/cache";
import type { Locale } from "@/lib/config/store";
import { magentoFetch } from "@/lib/graphql/server/magento-fetch";
import type { CategoryTreeNodeFragment } from "@/lib/graphql/generated/graphql";
import { CategoryTreeQuery } from "../queries/category-tree";
import type { MenuCategory } from "../types";

type RawNode = CategoryTreeNodeFragment & {
  children?: (RawNode | null)[] | null;
};

/** Keeps menu-visible, routable categories (url_path set), sorted by position. */
function toMenu(nodes: (RawNode | null)[] | null | undefined): MenuCategory[] {
  return (nodes ?? [])
    .filter((node): node is RawNode & { url_path: string } =>
      Boolean(node?.include_in_menu && node.url_path),
    )
    .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
    .map((node) => ({
      uid: node.uid,
      name: node.name ?? "",
      urlPath: node.url_path,
      children: toMenu(node.children),
    }));
}

export async function getCategoryTree(locale: Locale): Promise<MenuCategory[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("category-tree");

  const data = await magentoFetch({ query: CategoryTreeQuery, locale });
  return toMenu(data.categoryList?.[0]?.children as RawNode[] | undefined);
}
