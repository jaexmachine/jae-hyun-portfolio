import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import PortfolioShell from "../../components/PortfolioShell";
import { getProject, projects } from "../data";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

type ProjectRouteProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: ProjectRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found · Jae Hyun Tukushima" };

  return {
    title: `${project.title} · Jae Hyun Tukushima`,
    description: project.description,
    openGraph: { title: `${project.title} · Jae Hyun Tukushima`, description: project.description },
  };
}

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg aria-hidden="true" viewBox="0 0 20 20" className={diagonal ? "arrow diagonal" : "arrow"}><path d="M3 10h13M10 4l6 6-6 6" /></svg>;
}

function BrandMark() {
  return <span className="brand-mark"><Image className="brand-logo brand-logo-light" src="/rocket-j-light.png" alt="" width={1280} height={1280} sizes="42px" /><Image className="brand-logo brand-logo-dark" src="/rocket-j-dark.png" alt="" width={1280} height={1280} sizes="42px" priority /></span>;
}

export default async function ProjectPage({ params }: ProjectRouteProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const projectIndex = projects.findIndex(({ slug: currentSlug }) => currentSlug === slug);
  const nextProject = projects[(projectIndex + 1) % projects.length];

  return <PortfolioShell>
    <header className="topbar project-topbar">
      <Link className="brand" href="/#home" aria-label="Jae Hyun home"><BrandMark /><span className="brand-name">jae hyun<br /><small>PORTFOLIO / 2026</small></span></Link>
      <nav id="project-navigation" className="site-nav flex items-center gap-2 sm:gap-3 md:gap-8" aria-label="Main navigation"><Link href="/#research">Work</Link><Link href="/#about">About</Link><Link href="/#experience">Journey</Link><Link href="/#contact">Contact</Link></nav>
      <div className="top-actions"><span className="availability"><i /> OPEN TO OPPORTUNITIES</span><button className="theme-toggle" data-theme-toggle type="button" aria-label="Switch theme" aria-pressed="false" title="Switch theme"><span aria-hidden="true">☼</span></button><button className="mobile-menu-toggle" type="button" aria-controls="project-navigation" aria-expanded="false" aria-label="Open navigation"><span/><span/></button><Link className="contact-pill" href="/#contact">Let’s talk <Arrow diagonal /></Link></div>
    </header>

    <article className={`case-study case-${project.index} accent-${project.accent}`}>
      <div className="case-wrap">
        <Link className="case-back-link" href="/#projects"><Arrow /> Back to selected work</Link>
        <header className="case-hero">
          <div className="case-title-block">
            <div className="case-eyebrow"><span>{project.index} / PROJECT FILE</span><span className="case-status"><i />{project.state}</span></div>
            <h1>{project.title}</h1>
            <p>{project.description}</p>
          </div>
          <div className={`case-visual visual-${project.index}`} aria-label={`${project.title} visual summary`}>
            <div className="case-visual-grid" />
            <div className="case-orbit case-orbit-a" /><div className="case-orbit case-orbit-b" /><div className="case-orbit case-orbit-c" />
            <div className="case-visual-core"><span>{project.index}</span><i /></div>
            <span className="case-visual-label">{project.visualLabel}</span>
            <span className="case-visual-code">{project.visualCode}</span>
          </div>
        </header>

        <dl className="case-facts">
          <div><dt>PROJECT TYPE</dt><dd>{project.label}</dd></div>
          <div><dt>ROLE</dt><dd>{project.role}</dd></div>
          <div><dt>STATUS</dt><dd>{project.period}</dd></div>
          <div className="case-fact-stack"><dt>TOOLS</dt><dd>{project.stack.map((tool) => <span key={tool}>{tool}</span>)}</dd></div>
        </dl>

        <div className="case-sections">
          <section className="case-section" data-reveal>
            <div className="case-section-label"><span>01</span> PROJECT OVERVIEW</div>
            <div><h2>What it’s for</h2><p>{project.overview}</p></div>
          </section>
          <section className="case-section" data-reveal>
            <div className="case-section-label"><span>02</span> APPROACH</div>
            <div><h2>How it takes shape</h2><p>{project.approach}</p></div>
          </section>
          <section className="case-section case-state-section" data-reveal>
            <div className="case-section-label"><span>03</span> PROJECT STATUS</div>
            <div><h2>Where it stands</h2><p>{project.currentState}</p></div>
          </section>
        </div>

        <nav className="case-next-project" aria-label="Project navigation">
          <span>UP NEXT · {nextProject.index}</span>
          <Link href={`/projects/${nextProject.slug}`}><span>{nextProject.title}</span><Arrow diagonal /></Link>
        </nav>
      </div>
    </article>
    <footer className="footer"><Link className="brand" href="/#home" aria-label="Back to Jae Hyun home"><BrandMark /><span className="brand-name">jae hyun<br /><small>PORTFOLIO / 2026</small></span></Link><span>A PORTFOLIO IN PROGRESS <i>✳</i></span><Link href="/#projects">ALL PROJECTS ↑</Link></footer>
  </PortfolioShell>;
}
