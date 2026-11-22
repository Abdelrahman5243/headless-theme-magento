import { graphql } from "@/lib/graphql/generated";

export const CmsPageQuery = graphql(`
  query CmsPage($identifier: String!) {
    cmsPage(identifier: $identifier) {
      identifier
      title
      content_heading
      content
      meta_title
      meta_description
    }
  }
`);

/** Identifier of the page Magento uses as the home page (per Store View). */
export const CmsHomeIdentifierQuery = graphql(`
  query CmsHomeIdentifier {
    storeConfig {
      cms_home_page
    }
  }
`);
