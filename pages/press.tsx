import { GetStaticProps } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import BlogCard, { BlogMeta, formatDate } from '../components/BlogCard';
import CloseCta from '../components/CloseCta';
import Layout from '../components/Layout';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import Section from '../components/Section';
import VideoEmbed from '../components/VideoEmbed';
import { getPostMetas } from '../lib/content';
import { eventNoteSlugs, press, talks, yearStats } from '../lib/press';

const container = 'max-w-6xl mx-auto px-4 sm:px-6 lg:px-8';
const arrowLink = 'group inline-flex items-center gap-1.5 text-sm font-semibold text-accent-ink hover:text-fg transition-colors';
const isExternal = (href: string) => href.startsWith('http');

const PressPage = ({ notes }: { notes: BlogMeta[] }) => (
  <Layout
    title="Press & talks"
    path="/press"
    description="Interviews with Luigi Russo, his talks at MeasureCamp and other analytics events, and notes from the conferences he attends."
    bleed
    header={
      <PageHeader
        kicker="Press"
        title="Press & talks"
        intro="Interviews, the sessions I've given, and notes from the events I go to. For interview or speaking requests, write to info@lrusso.it."
      />
    }
  >
    <div className={`${container} py-14 md:py-20 space-y-24 md:space-y-32`}>
      {/* The year in numbers: same treatment as the stats rows in the blog posts */}
      <Reveal>
        <p className="font-mono text-xs text-muted">{yearStats.year} in numbers</p>
        <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-5 tabular-nums sm:grid-cols-4">
          {yearStats.items.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className={`block text-4xl font-semibold leading-none tracking-[-0.02em] ${s.key ? 'text-accent-ink' : 'text-fg'}`}>{s.value}</span>
                <span className="mt-2 block text-sm leading-snug text-muted">{s.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <Section title="Interviews">
        <div className="space-y-16">
          {press.map((item) => (
            <Reveal key={item.url} className="grid gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-8">
                {item.youtubeId ? (
                  <VideoEmbed youtubeId={item.youtubeId} title={item.title} outlet={item.outlet} />
                ) : null}
              </div>
              <div className="lg:col-span-4">
                <p className="font-mono text-xs text-muted">
                  {formatDate(item.date, 'long')} ·{' '}
                  <a href={item.outletUrl} target="_blank" rel="noreferrer" className="hover:text-fg underline underline-offset-[3px] decoration-line">
                    {item.outlet}
                  </a>
                </p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight leading-snug [text-wrap:balance]">{item.title}</h3>
                <p className="mt-4 text-muted leading-relaxed">{item.caption}</p>
                {item.credit && (
                  <p className="mt-6 text-sm text-muted">
                    Produced by {item.outlet}:{' '}
                    {item.credit.map((c, i) => (
                      <span key={c.href}>
                        {i > 0 && ' · '}
                        <a
                          href={c.href}
                          target="_blank"
                          rel="noreferrer"
                          className="text-accent-ink underline underline-offset-[3px] decoration-accent/40 hover:decoration-accent"
                          data-analytics-event="outbound_click"
                          data-analytics-category="Press"
                          data-analytics-label={`${item.outlet} ${c.label}`}
                        >
                          {c.label}
                        </a>
                      </span>
                    ))}
                  </p>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section title="Talks" description="Sessions I've run at analytics events and unconferences.">
        <div className="divide-y divide-line border-y border-line">
          {talks.map((t) => {
            const external = isExternal(t.href);
            const linkProps = {
              className: arrowLink,
              'data-analytics-event': 'select_content',
              'data-analytics-category': 'Talk',
              'data-analytics-label': `${t.event} ${t.date.slice(0, 4)}`
            };
            const label = (
              <>
                {t.linkLabel} <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-0.5">→</span>
              </>
            );
            return (
              <Reveal key={`${t.event}-${t.date}`} className="grid gap-2 py-8 md:grid-cols-[200px_1fr] md:gap-10">
                <p className="font-mono text-xs text-muted md:pt-1.5">
                  {formatDate(t.date)}
                  <span className="block md:mt-1">{t.event}</span>
                  <span className="block">{t.place}</span>
                </p>
                <div>
                  <h3 className="text-xl sm:text-2xl font-semibold tracking-tight leading-snug [text-wrap:balance]">{t.title}</h3>
                  <p className="mt-2 max-w-[65ch] text-muted">{t.summary}</p>
                  {t.photos && t.photos.length > 0 && (
                    <div className={`mt-6 grid gap-3 ${t.photos.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
                      {t.photos.map((ph, i) => {
                        const featured = t.photos!.length === 3 && i === 0;
                        return (
                          <a
                            key={ph.src}
                            href={ph.src}
                            target="_blank"
                            rel="noopener"
                            className={`group/photo relative block overflow-hidden rounded-xl border border-line bg-surface ${
                              featured ? 'col-span-2 row-span-2 aspect-[4/3]' : t.photos!.length === 3 ? 'h-full min-h-[60px]' : 'aspect-[4/3]'
                            }`}
                            data-analytics-event="select_content"
                            data-analytics-category="Event photo"
                            data-analytics-label={`${t.event} ${t.date.slice(0, 4)}`}
                          >
                            <Image
                              src={ph.src}
                              alt={ph.alt}
                              fill
                              className="object-cover transition-transform duration-500 group-hover/photo:scale-[1.03]"
                              sizes={featured ? '(min-width: 1024px) 560px, 66vw' : '(min-width: 1024px) 280px, 33vw'}
                            />
                          </a>
                        );
                      })}
                    </div>
                  )}
                  <p className="mt-4">
                    {external ? (
                      <a href={t.href} target="_blank" rel="noreferrer" {...linkProps}>{label}</a>
                    ) : (
                      <Link href={t.href} {...linkProps}>{label}</Link>
                    )}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {notes.length > 0 && (
        <Section
          title="Event notes"
          description="What I took away from the conferences and meetups I attended."
          action={<Link href="/blog" className={arrowLink}>All writing <span aria-hidden="true">→</span></Link>}
        >
          <div className="divide-y divide-line border-y border-line">
            {notes.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </Section>
      )}
    </div>
    <CloseCta title="Interview, panel or speaking slot?" location="Press" />
  </Layout>
);

export const getStaticProps: GetStaticProps = async () => {
  const bySlug = new Map(getPostMetas().map((p) => [p.slug, p]));
  const notes = eventNoteSlugs.map((s) => bySlug.get(s)).filter(Boolean) as BlogMeta[];
  return { props: { notes } };
};

export default PressPage;
