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
    <main className="min-h-screen bg-background text-foreground pb-20">
      {/* Hero */}
      <section className="relative pt-12 pb-16 px-4 overflow-hidden border-b border-foreground/10">
        <div className="relative max-w-5xl mx-auto">
          <Link
            href="/#projects"
            className="btn-outline px-4 py-2 text-xs mb-8 inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Projects
          </Link>

          <div className="flex flex-wrap gap-2.5 mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 text-xs border border-foreground/20 text-foreground/80 bg-background"
              >
                {tag}
              </span>
            ))}
            {project.status && (
              <span className="label-mono px-2.5 py-1 text-xs border border-foreground/30 text-foreground bg-foreground/5">
                {project.status}
              </span>
            )}
          </div>

          <h1 className="font-heading text-5xl sm:text-7xl lg:text-8xl tracking-wide text-foreground mb-4">
            {project.title}
          </h1>

          <div className="flex flex-wrap gap-6 text-foreground/60 text-sm mt-6">
            <span className="flex items-center gap-2">
              <Layers className="w-4 h-4" />
              {project.role}
            </span>
            <span className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              {project.year}
            </span>
          </div>
        </div>
      </section>

      {/* Project Images */}
      <section className="px-4 pt-12 pb-8 border-b border-foreground/10 bg-background">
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
            <div className="w-full aspect-[21/9] md:aspect-[3/1] border border-foreground/15 bg-foreground/[0.03] overflow-hidden flex items-center justify-center relative">
              <Image src={project.image} alt={project.title} fill className="object-cover" priority />
            </div>
          ) : (
            <div className="w-full aspect-[21/9] md:aspect-[3/1] border border-foreground/15 bg-foreground/[0.03] overflow-hidden flex items-center justify-center relative">
              <div className="flex flex-col items-center gap-3 text-foreground/30">
                <ImageIcon className="w-12 h-12 stroke-1 opacity-50" />
                <span className="label-mono text-xs tracking-wider">Project Cover Image · In Development</span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Overview */}
      <section className="py-16 px-4 border-b border-foreground/10">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-12 items-start">
          <div className="md:col-span-2">
            <h2 className="font-heading text-3xl sm:text-4xl text-foreground tracking-wide mb-4">
              OVERVIEW
            </h2>
            <p className="text-base sm:text-lg text-foreground/75 leading-relaxed">
              {project.longDescription}
            </p>
          </div>
          <div className="flex flex-col gap-3">
            {project.link && project.link !== "#" && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline px-5 py-3 text-xs gap-2"
              >
                <ExternalLink className="w-4 h-4" />
                Live Demo
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline px-5 py-3 text-xs gap-2"
              >
                <FaGithub className="w-4 h-4" />
                View Code
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 px-4 border-b border-foreground/10">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-heading text-3xl sm:text-4xl text-foreground tracking-wide mb-8">
            KEY FEATURES
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {project.features.map((feature, i) => (
              <div
                key={i}
                className="p-6 border border-foreground/15 bg-foreground/[0.015]"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-2 h-2 bg-foreground" />
                  <h3 className="font-semibold text-foreground text-base">{feature.title}</h3>
                </div>
                <p className="text-foreground/70 text-sm leading-relaxed pl-5">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Challenges & Outcome */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="font-heading text-3xl sm:text-4xl text-foreground tracking-wide mb-4">
              CHALLENGES
            </h2>
            <p className="text-foreground/75 leading-relaxed text-sm sm:text-base">{project.challenges}</p>
          </div>
          <div>
            <h2 className="font-heading text-3xl sm:text-4xl text-foreground tracking-wide mb-4">
              OUTCOME
            </h2>
            <p className="text-foreground/75 leading-relaxed text-sm sm:text-base">{project.outcome}</p>
          </div>
        </div>

        {/* Navigation between projects */}
        <div className="max-w-5xl mx-auto mt-16 pt-8 border-t border-foreground/10 flex justify-between items-center gap-4 flex-wrap">
          {projects.map((p) =>
            p.slug !== project.slug ? (
              <Link
                key={p.slug}
                href={`/projects/${p.slug}`}
                className="btn-outline px-4 py-2 text-xs gap-2"
              >
                <span>Next: {p.title}</span>
                <ArrowLeft className="w-3.5 h-3.5 rotate-180" />
              </Link>
            ) : null
          )}
        </div>
      </section>
    </main>
  );
}
