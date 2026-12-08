import { GetStaticProps } from 'next';
import CloseCta from '../../components/CloseCta';
import Layout from '../../components/Layout';
import PageHeader from '../../components/PageHeader';
import ProjectCard, { ProjectMeta } from '../../components/ProjectCard';
import Reveal from '../../components/Reveal';
import { getProjectMetas } from '../../lib/content';
import { hackathons } from '../../lib/hackathons';
import Image from 'next/image';

const ProjectsPage = ({ projects }: { projects: ProjectMeta[] }) => {
  // Order on the page: lead product (wide), other products, hackathon builds, then personal tools.
  const products = projects.filter((p) => p.section !== 'tools');
  const tools = projects.filter((p) => p.section === 'tools');
  const [lead, ...rest] = products;

  return (
  <Layout
    title="Projects"
    path="/projects"
    description="Russo Technologies: AI products built by Luigi Russo, including AskVio."
    bleed
    header={
      <PageHeader
        kicker="Russo Technologies"
        title="What I'm building"
        intro="My product lab: AI products built with the measurement discipline of a decade in analytics. AskVio is live in production."
      />
    }
  >
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
      <div className="grid gap-6 md:grid-cols-2">
        {lead && (
          <Reveal className="md:col-span-2">
            <ProjectCard project={lead} wide />
          </Reveal>
        )}
        {rest.map((project, i) => (
          <Reveal key={project.slug} delay={0.05 * (i % 2)} className="h-full">
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>

      {/* Hackathon builds: kept apart from the products on purpose */}
      <section id="hackathons" className="mt-24 scroll-mt-24" data-analytics-section="Hackathons">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.03em]">Hackathon builds</h2>
        <p className="mt-3 max-w-[62ch] text-lg text-muted">
          Prototypes built in two-day hackathons in San Francisco, spring 2026. Rough edges included, code on GitHub.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {hackathons.map((h, i) => (
            <Reveal key={h.repo} delay={0.05 * i} className="h-full">
              <a
                href={`https://github.com/lurus92/${h.repo}`}
                target="_blank"
                rel="noreferrer"
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-fg/30"
                data-analytics-event="outbound_click"
                data-analytics-category="Hackathon"
                data-analytics-label={h.name}
              >
                <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-[#0b1220]">
                  {h.image ? (
                    <Image
                      src={h.image.src}
                      alt={h.image.alt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      sizes="(min-width: 768px) 380px, 100vw"
                    />
                  ) : (
                    <div className="theme-navy absolute inset-0 flex flex-col justify-between p-5 text-fg">
                      <span className="font-mono text-xs text-muted">github.com/lurus92</span>
                      <span className="font-mono text-xl sm:text-2xl text-accent break-all">/{h.repo}</span>
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-mono text-xs text-muted">
                    {h.dates} · {h.event}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight group-hover:text-accent-ink transition-colors">{h.name}</h3>
                  <p className="mt-2 text-muted leading-relaxed">{h.summary}</p>
                  <p className="mt-3 text-sm leading-relaxed text-fg/80">{h.note}</p>
                  <p className="mt-auto pt-5 font-mono text-xs text-muted">
                    {h.stack.join(' / ')} <span aria-hidden="true">· GitHub ↗</span>
                  </p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {tools.length > 0 && (
        <section id="tools" className="mt-24 scroll-mt-24" data-analytics-section="Tools">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.03em]">Personal tools</h2>
          <p className="mt-3 max-w-[62ch] text-lg text-muted">
            Things I built for my own use and published as open source.
          </p>
          <div className="mt-10 grid gap-6">
            {tools.map((project) => (
              <Reveal key={project.slug}>
                <ProjectCard project={project} wide />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </div>
    <CloseCta location="Projects" title="Want to build something together?" />
  </Layout>
  );
};

export const getStaticProps: GetStaticProps = async () => ({ props: { projects: getProjectMetas() } });

export default ProjectsPage;
