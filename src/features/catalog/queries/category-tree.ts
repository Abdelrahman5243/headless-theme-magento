import { graphql } from "@/lib/graphql/generated";

/** Store root category with three menu levels. */
export const CategoryTreeQuery = graphql(`
  query CategoryTree {
    categoryList {
      uid
      children {
        ...CategoryTreeNode
        children {
          ...CategoryTreeNode
          children {
            ...CategoryTreeNode
          }
        }
      }
    }
  }
`);

export const CategoryTreeNodeFragment = graphql(`
  fragment CategoryTreeNode on CategoryTree {
    uid
    name
    url_path
    include_in_menu
    position
  }
`);
