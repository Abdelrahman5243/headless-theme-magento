import { graphql } from "@/lib/graphql/generated";

/** Category metadata and one page of its products, in a single request. */
export const CategoryPageQuery = graphql(`
  query CategoryPage($urlPath: String!, $pageSize: Int!, $currentPage: Int!) {
    categoryList(filters: { url_path: { eq: $urlPath } }) {
      uid
      name
      url_path
      meta_title
      meta_description
      description
      breadcrumbs {
        category_uid
        category_name
        category_url_path
      }
      children {
        uid
        name
        url_path
        include_in_menu
        position
      }
    }
    products(
      filter: { category_url_path: { eq: $urlPath } }
      pageSize: $pageSize
      currentPage: $currentPage
    ) {
      total_count
      page_info {
        current_page
        page_size
        total_pages
      }
      items {
        ...ProductCard
      }
    }
  }
`);
