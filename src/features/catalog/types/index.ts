import type {
  CategoryPageQuery,
  ProductCardFragment,
  ProductDetailsFragment,
} from "@/lib/graphql/generated/graphql";

/** Feature-level aliases over generated types. Never redefine fields by hand. */
export type Product = ProductDetailsFragment;
export type ProductCard = ProductCardFragment;
export type Category = NonNullable<
  NonNullable<CategoryPageQuery["categoryList"]>[number]
>;

export type CategoryPage = {
  category: Category;
  products: ProductCard[];
  totalCount: number;
  currentPage: number;
  totalPages: number;
};

/** Normalized menu node (view model built from the generated tree type). */
export type MenuCategory = {
  uid: string;
  name: string;
  urlPath: string;
  children: MenuCategory[];
};
