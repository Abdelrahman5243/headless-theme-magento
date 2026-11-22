import { normalizePageBuilderHtml } from "../lib/page-builder";

/**
 * Renders Magento CMS / Page Builder HTML. Content is authored by store admins
 * in Magento (trusted source); scripts inside innerHTML never execute.
 * Page Builder's inline styles target `#html-body`, hence the wrapper id
 * (one CMS block per page). Banners, responsive images, sliders and columns
 * are made to work by `normalizePageBuilderHtml` + `.cms-content` CSS.
 */
export function CmsContent({ html }: { html: string | null | undefined }) {
  if (!html) return null;
  return (
    <div
      id="html-body"
      className="cms-content prose prose-neutral max-w-none prose-img:my-0"
      dangerouslySetInnerHTML={{ __html: normalizePageBuilderHtml(html) }}
    />
  );
}
