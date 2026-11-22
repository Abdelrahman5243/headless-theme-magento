import type { CmsPageQuery } from "@/lib/graphql/generated/graphql";

export type CmsPage = NonNullable<CmsPageQuery["cmsPage"]>;
