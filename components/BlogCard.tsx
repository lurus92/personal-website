import Image from 'next/image';
import Link from 'next/link';

export interface BlogMeta {
  slug: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  place?: string | null;
  cover?: string | null;
  coverAlt?: string | null;
  thumb?: string;
  thumbGenerated?: boolean;
  /** hidden: true in frontmatter; only listed under `npm run dev:drafts` */
  draft?: boolean;
}

/** Image for a post: generated covers fill the frame, own covers (diagrams) sit on white with padding. */
export const PostThumb = ({ post, sizes, priority }: { post: BlogMeta; sizes: string; priority?: boolean }) =>
  post.thumb ? (
    <Image
      src={post.thumb}
      alt={post.thumbGenerated ? '' : post.coverAlt ?? ''}
      fill
      priority={priority}
      className={`transition-transform duration-500 group-hover:scale-[1.02] ${post.thumbGenerated ? 'object-cover' : 'object-contain p-4'}`}
      sizes={sizes}
    />
  ) : null;

export const DraftBadge = () => (
  <span className="mr-2 inline-block rounded border border-amber-500/60 bg-amber-400/15 px-1.5 py-0.5 align-middle font-mono text-[11px] font-medium uppercase tracking-wide text-amber-700">Draft</span>
);

export const thumbFrame = (post: BlogMeta) =>
  `relative overflow-hidden rounded-2xl border border-line ${post.thumbGenerated ? 'bg-[#0b1220]' : 'bg-white'}`;

export const formatDate = (d: string, month: 'short' | 'long' = 'short') =>
  new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month, year: 'numeric' });

// One row in the writing index: meta column on the left, title + summary on the right.
const BlogCard = ({ post }: { post: BlogMeta }) => (
  <Link href={`/blog/${post.slug}`} data-analytics-event="select_content" data-analytics-category="Blog post" data-analytics-label={post.title} data-analytics-location="Blog list" className="group grid grid-cols-[1fr_104px] gap-x-5 gap-y-2 py-8 sm:grid-cols-[1fr_160px] md:grid-cols-[200px_1fr_220px] md:gap-x-10">
    <p className="font-mono text-xs text-muted md:pt-1.5">
      {formatDate(post.date)}
      {post.place ? <span className="block md:mt-1">{post.place}</span> : null}
    </p>
    {post.thumb && (
      <div className={`${thumbFrame(post)} row-span-2 aspect-[16/10] self-start !rounded-xl md:order-last md:row-span-1`}>
        <PostThumb post={post} sizes="(min-width: 768px) 220px, 160px" />
      </div>
    )}
    <div>
      <h3 className="text-xl sm:text-2xl font-semibold tracking-tight leading-snug group-hover:text-accent-ink transition-colors [text-wrap:balance]">
        {post.draft && <DraftBadge />}
        {post.title}
      </h3>
      <p className="mt-2 max-w-[65ch] text-muted">{post.summary}</p>
      {post.tags.length > 0 && <p className="mt-3 font-mono text-xs text-muted">{post.tags.slice(0, 4).join(' / ')}</p>}
    </div>
  </Link>
);

export default BlogCard;
