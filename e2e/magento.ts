/**
 * Test data straight from Magento, so tests don't depend on catalog content.
 */
type Item = { __typename: string; url_key: string | null; name: string | null; stock_status: string | null };

export async function findInStockProduct(): Promise<{ urlKey: string; name: string }> {
  const url = process.env.MAGENTO_GRAPHQL_URL;
  if (!url) throw new Error("MAGENTO_GRAPHQL_URL is not set");

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", Store: "default" },
    body: JSON.stringify({
      query: `{ products(search: "", pageSize: 100) {
        items { __typename url_key name stock_status }
      } }`,
    }),
  });
  const { data } = (await response.json()) as { data: { products: { items: Item[] } } };
  const product = data.products.items.find(
    (item) =>
      item.__typename === "SimpleProduct" &&
      item.stock_status === "IN_STOCK" &&
      item.url_key &&
      item.name,
  );
  if (!product) throw new Error("No in-stock simple product found in Magento");
  return { urlKey: product.url_key!, name: product.name! };
}
