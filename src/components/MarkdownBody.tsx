import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize';
import rehypeSlug from 'rehype-slug';

const schema = {
  ...defaultSchema,
  tagNames: [...(defaultSchema.tagNames || []), 'aside'],
  attributes: {
    ...defaultSchema.attributes,
    '*': [...(defaultSchema.attributes?.['*'] || []), 'className', 'id', 'ariaLabel'],
    a: [...(defaultSchema.attributes?.a || []), 'id', 'className'],
    aside: ['className', 'ariaLabel'],
  },
};

type BannerPosition = 'top' | 'middle' | 'bottom';

const banners: Record<BannerPosition, { eyebrow: string; heading: string }> = {
  top: { eyebrow: 'Practice desk support', heading: 'Hand routine admin work to a trained remote team' },
  middle: { eyebrow: 'Nonclinical support', heading: 'Keep intake, billing, and follow-up moving' },
  bottom: { eyebrow: 'A calmer administrative queue', heading: 'Start with one workflow and a clear owner' },
};

function ArticleBanner({ position }: { position: BannerPosition }) {
  const copy = banners[position];
  return <aside className="owner-sheet-banner article-banner-shell" data-article-banner={position} aria-label="Practice administration consultation">
    <div className="article-banner-copy">
      <p className="article-banner-eyebrow">{copy.eyebrow}</p>
      <p className="article-banner-heading">{copy.heading}</p>
    </div>
    <a className="owner-sheet-banner-button article-banner-cta" href="/contact-us" id={`body-cta-${position}`}>Book a Free Consultation <span aria-hidden="true">↗</span></a>
  </aside>;
}

// Split the Markdown into four segments so body CTAs land near the top, middle, and bottom of the rendered article.
function splitForBanners(source: string): [string, string, string, string] {
  const parts = source.trim().split(/\n\s*\n/);
  if (parts.length < 4) return [source, '', '', ''];
  const weight = parts.map((part) => part.trim().length);
  const total = weight.reduce((sum, value) => sum + value, 0) || 1;
  const cumulative = parts.map((_, index) => weight.slice(0, index).reduce((sum, value) => sum + value, 0) / total);
  const h2Starts = parts.map((part, index) => (/^##\s+/.test(part.trim()) ? index : -1)).filter((index) => index > 0);
  const firstH2 = h2Starts[0] ?? 1;
  const topIndex = firstH2;
  const referencesIndex = parts.findIndex((part) => /^##\s+references\s*$/i.test(part.trim()));
  const bottomIndex = referencesIndex > topIndex ? referencesIndex : parts.length - 1;
  const middleCandidates = h2Starts.filter((index) => index > topIndex && index < bottomIndex);
  const pool = middleCandidates.length ? middleCandidates : parts.map((_, index) => index).filter((index) => index > topIndex && index < bottomIndex);
  const middleIndex = pool.reduce((best, index) => Math.abs(cumulative[index] - 0.5) < Math.abs(cumulative[best] - 0.5) ? index : best, pool[0] ?? topIndex + 1);
  const safeMiddle = Math.min(Math.max(middleIndex, topIndex + 1), Math.max(topIndex + 1, bottomIndex - 1));
  const safeBottom = Math.max(bottomIndex, safeMiddle + 1);
  return [
    parts.slice(0, topIndex).join('\n\n'),
    parts.slice(topIndex, safeMiddle).join('\n\n'),
    parts.slice(safeMiddle, safeBottom).join('\n\n'),
    parts.slice(safeBottom).join('\n\n'),
  ];
}

export function MarkdownBody({ source, withBanners = false }: { source: string; withBanners?: boolean }) {
  const renderMarkdown = (markdown: string) => <ReactMarkdown
    remarkPlugins={[remarkGfm]}
    rehypePlugins={[rehypeRaw, [rehypeSanitize, schema], rehypeSlug]}
    components={{
      table: ({ children }) => <div className="table-wrap"><table>{children}</table></div>,
      a: ({ href, children, ...props }) => {
        const external = href?.startsWith('http');
        return <a href={href} {...props} {...(external ? { rel: 'noopener noreferrer' } : {})}>{children}</a>;
      },
      img: ({ src, alt }) => <img src={typeof src === 'string' ? src : ''} alt={alt || ''} loading="lazy" />,
    }}
  >
    {markdown}
  </ReactMarkdown>;
  if (!withBanners) return renderMarkdown(source);
  const segments = splitForBanners(source);
  const positions: BannerPosition[] = ['top', 'middle', 'bottom'];
  return <>
    {segments[0] && renderMarkdown(segments[0])}
    <ArticleBanner position="top" />
    {segments[1] && renderMarkdown(segments[1])}
    <ArticleBanner position="middle" />
    {segments[2] && renderMarkdown(segments[2])}
    <ArticleBanner position="bottom" />
    {segments[3] && renderMarkdown(segments[3])}
  </>;
}
