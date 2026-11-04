import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Calendar, Layers, Image as ImageIcon } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Image from "next/image";
import { getProjectBySlug, projects } from "@/lib/projects-data";
import { ProjectGallery } from "@/components/ui/project-gallery";

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: `${project.title} | Marc Joefreal Guiang`,
    description: project.description,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  return (
    <main className="min-h-screen bg-background text-text-primary pb-20">
      {/* Hero Header */}
      <section className="relative pt-8 sm:pt-12 pb-12 sm:pb-16 px-4 border-b border-border-divider">
        <div className="relative max-w-5xl mx-auto">
          <Link
            href="/#projects"
            className="btn-outline px-4 py-2.5 text-xs mb-8 inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>BACK TO PROJECTS</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="badge-mono">
              {project.category.toUpperCase()}
            </span>
            {project.status && (
              <span className="badge-mono border-amber-600/50 text-amber-700 dark:text-amber-400">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-600 animate-pulse" />
                {project.status.toUpperCase()}
              </span>
            )}
          </div>

          <h1 className="font-heading text-4xl sm:text-6xl lg:text-7xl text-text-primary mb-4 leading-[0.95]">
            {project.title.toUpperCase()}
          </h1>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-text-secondary label-mono text-xs mt-4">
            <span className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-text-primary" />
              {project.role.toUpperCase()}
            </span>
            <span className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-text-primary" />
              {project.year}
            </span>
          </div>
        </div>
      </section>

      {/* Project Images Gallery */}
      <section className="px-4 py-8 sm:py-12 border-b border-border-divider bg-background">
        <div className="max-w-5xl mx-auto">
          {project.slug === "isangdiwa" ? (
            <ProjectGallery
              images={[
                { src: "/images/isangdiwa/homepage.jpg", alt: "Home Page" },
                { src: "/images/isangdiwa/admindashboard.jpg", alt: "Admin Dashboard" },
                { src: "/images/isangdiwa/chatbot.jpg", alt: "AI Chatbot" },
              ]}
            />
          ) : project.image ? (
            <div className="w-full aspect-[16/9] border border-border-card bg-foreground/[0.03] overflow-hidden flex items-center justify-center relative">
              <Image
                src={project.image}
                alt={project.title}
                fill
                loading="lazy"
                sizes="(min-width: 1024px) 1000px, 100vw"
                className="object-cover"
              />
            </div>
          ) : (
            <div className="w-full aspect-[16/9] border border-border-card bg-foreground/[0.03] overflow-hidden flex items-center justify-center relative">
              <div className="flex flex-col items-center gap-3 text-text-secondary">
                <ImageIcon className="w-12 h-12 stroke-1 opacity-50" />
                <span className="label-mono text-xs">PROJECT COVER IMAGE · IN DEVELOPMENT</span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Overview & CTAs: Stacked on mobile (<768px), side-by-side on desktop */}
      <section className="py-12 sm:py-16 px-4 border-b border-border-divider">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12 items-start">
          <div className="md:col-span-2">
            <h2 className="card-title text-text-primary mb-4">
              OVERVIEW
            </h2>
            <p className="body-p text-sm sm:text-base">
              {project.longDescription}
            </p>

            {/* Chips matching home page styling */}
            <div className="flex flex-wrap gap-2 mt-6">
              {project.tags.map((tag) => (
                <span key={tag} className="chip-mono">
                  {tag.toUpperCase()}
                </span>
              ))}
            </div>
          </div>

          {/* Full-width CTAs on mobile */}
          <div className="flex flex-col gap-3 w-full">
            {project.link && project.link !== "#" && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline w-full px-5 py-3.5 text-xs gap-2 text-center"
              >
                <span>LIVE DEMO</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline w-full px-5 py-3.5 text-xs gap-2 text-center"
              >
                <FaGithub className="w-4 h-4" />
                <span>VIEW CODE</span>
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-12 sm:py-16 px-4 border-b border-border-divider">
        <div className="max-w-5xl mx-auto">
          <h2 className="card-title text-text-primary mb-6 sm:mb-8">
            KEY FEATURES
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {project.features.map((feature, i) => (
              <div
                key={i}
                className="p-5 sm:p-6 border border-border-card bg-foreground/[0.015]"
              >
                <div className="flex items-center gap-3 mb-2.5">
                  <div className="w-2 h-2 bg-text-primary shrink-0" />
                  <h3 className="font-heading text-lg text-text-primary">{feature.title.toUpperCase()}</h3>
                </div>
                <p className="desc-text pl-5 text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Challenges & Outcome */}
      <section className="py-12 sm:py-16 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
          <div>
            <h2 className="card-title text-text-primary mb-4">
              CHALLENGES
            </h2>
            <p className="desc-text text-sm sm:text-base">{project.challenges}</p>
          </div>
          <div>
            <h2 className="card-title text-text-primary mb-4">
              OUTCOME
            </h2>
            <p className="desc-text text-sm sm:text-base">{project.outcome}</p>
          </div>
        </div>

        {/* Clear Back and Next navigation */}
        <div className="max-w-5xl mx-auto mt-12 sm:mt-16 pt-8 border-t border-border-divider flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4">
          <Link
            href="/#projects"
            className="btn-outline px-4 py-3 text-xs gap-2 text-center"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>BACK TO ALL PROJECTS</span>
          </Link>

          {projects.map((p) =>
            p.slug !== project.slug ? (
              <Link
                key={p.slug}
                href={`/projects/${p.slug}`}
                className="btn-outline px-4 py-3 text-xs gap-2 text-center"
              >
                <span>NEXT: {p.title.toUpperCase()}</span>
                <ArrowLeft className="w-3.5 h-3.5 rotate-180" />
              </Link>
            ) : null
          )}
        </div>
      </section>
    </main>
  );
}
