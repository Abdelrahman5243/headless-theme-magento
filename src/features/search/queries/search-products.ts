import { graphql } from "@/lib/graphql/generated";

export const SearchProductsQuery = graphql(`
  query SearchProducts($search: String!, $pageSize: Int!, $currentPage: Int!) {
    products(search: $search, pageSize: $pageSize, currentPage: $currentPage) {
      total_count
      page_info {
        current_page
        total_pages
      }
      items {
        ...ProductCard
      }
    }
  }
`);
