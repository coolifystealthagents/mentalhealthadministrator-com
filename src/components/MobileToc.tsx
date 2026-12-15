import type { ContentHeading } from '@/lib/content';

export function MobileToc({ items }: { items: ContentHeading[] }) {
  if (!items.length) return null;
  return <details className="mobile-toc" aria-label="Article contents">
    <summary className="mobile-toc-toggle"><span>On this page</span><span aria-hidden="true" className="mobile-toc-chevron">Open</span></summary>
    <nav id="mobile-toc-list" aria-label="Table of contents">{items.map((item) => <a key={item.id} href={`#${item.id}`}>{item.label}</a>)}</nav>
  </details>;
}
