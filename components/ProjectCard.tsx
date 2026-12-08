import Image from 'next/image';
import Link from 'next/link';

export interface ProjectMeta {
  slug: string;
  name: string;
  status: string;
  tags: string[];
  summary: string;
  icon?: string | null;
  image?: string | null;
  imageAlt?: string | null;
  url?: string | null;
  urlLabel?: string | null;
  /** 'products' (default) or 'tools': personal tools sit below the hackathon strip on /projects */
  section?: string;
  /** Muted looping clip shown instead of the image on the card (file in public/videos/) */
  video?: string | null;
}

// Screenshot when there is one; otherwise the icon on an accent-tinted field.
// wide: image and text side by side from md up (used for the lead product and single-card rows).
const ProjectCard = ({ project, wide = false }: { project: ProjectMeta; wide?: boolean }) => (
  <Link
    href={`/projects/${project.slug}`}
    data-analytics-event="select_content" data-analytics-category="Project" data-analytics-label={project.name}
    data-analytics-location="Projects"
    className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-fg/30 ${wide ? 'md:flex-row-reverse' : ''}`}
  >
    <div className={`relative aspect-[16/10] overflow-hidden border-b border-line bg-[#0b1220] ${wide ? 'md:w-[58%] md:shrink-0 md:border-b-0 md:border-l' : ''}`}>
      {project.video ? (
        <video
          src={`/videos/${project.video}`}
          poster={project.image ? `/images/${project.image}` : undefined}
          aria-label={project.imageAlt ?? `${project.name} product tour`}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : project.image ? (
        <Image
          src={`/images/${project.image}`}
          alt={project.imageAlt ?? `${project.name} screenshot`}
          fill
          className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
          sizes={wide ? '(min-width: 768px) 660px, 100vw' : '(min-width: 768px) 560px, 100vw'}
        />
      ) : project.icon ? (
        <div className="absolute inset-0 grid place-items-center bg-accent/10">
          <span className="relative size-24 overflow-hidden rounded-2xl bg-white shadow-[0_20px_40px_-20px_rgba(11,18,32,0.5)]">
            <Image src={`/images/${project.icon}`} alt="" fill className="object-contain p-4" sizes="96px" />
          </span>
        </div>
      ) : null}
    </div>
    <div className={`flex flex-1 flex-col p-6 ${wide ? 'md:p-10 md:justify-center' : ''}`}>
      <p className="font-mono text-xs text-accent-ink">{project.status}</p>
      <h3 className={`mt-2 font-semibold ${wide ? 'text-2xl md:text-4xl' : 'text-2xl'} tracking-tight group-hover:text-accent-ink transition-colors`}>{project.name}</h3>
      <p className="mt-2 text-muted leading-relaxed">{project.summary}</p>
      {project.tags.length > 0 && (
        <p className="mt-auto pt-5 font-mono text-xs text-muted">{project.tags.slice(0, 3).join(' / ')}</p>
      )}
    </div>
  </Link>
);

export default ProjectCard;
