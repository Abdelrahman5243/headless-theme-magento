/**
 * Renders Magento CMS / Page Builder HTML. Content is authored by store admins
 * in Magento (trusted source); scripts inside innerHTML never execute.
 * Page Builder's inline styles target `#html-body`, hence the wrapper id
 * (one CMS block per page). Interactive widgets (e.g. sliders) render static.
 */
export function CmsContent({ html }: { html: string | null | undefined }) {
  if (!html) return null;
  return <div id="html-body" className="cms-content" dangerouslySetInnerHTML={{ __html: html }} />;
}
