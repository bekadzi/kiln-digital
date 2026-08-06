import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/lib/mockData/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: project.summary,
    openGraph: { title: project.title, description: project.summary, images: [project.image] },
  };
}

export default function ProjectDetailPage({ params }) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) notFound();

  return (
    <div className="container-page py-16">
      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 text-xs text-ink-dim dark:text-ink-lightDim hover:text-ink dark:hover:text-ink-light mb-6"
      >
        <ArrowLeft size={13} /> Back to projects
      </Link>

      <div className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2">
          <div className="relative aspect-[16/10] rounded-sharp overflow-hidden bg-ink/5 dark:bg-white/5">
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="object-cover"
              priority
            />
          </div>

          <h1 className="font-display text-3xl font-medium text-ink dark:text-ink-light mt-8">
            {project.title}
          </h1>
          <p className="mt-4 text-ink-dim dark:text-ink-lightDim leading-relaxed">
            {project.description}
          </p>
        </div>

        <aside className="space-y-6">
          <div className="rounded-sharp border border-line dark:border-line-dark p-5">
            <dl className="space-y-4 text-sm">
              <div>
                <dt className="text-xs text-ink-dim dark:text-ink-lightDim mb-1">Client</dt>
                <dd className="text-ink dark:text-ink-light">{project.client}</dd>
              </div>
              <div>
                <dt className="text-xs text-ink-dim dark:text-ink-lightDim mb-1">Category</dt>
                <dd className="text-ink dark:text-ink-light">{project.category}</dd>
              </div>
              <div>
                <dt className="text-xs text-ink-dim dark:text-ink-lightDim mb-1">Year</dt>
                <dd className="font-mono text-ink dark:text-ink-light">{project.year}</dd>
              </div>
            </dl>
          </div>

          <div className="rounded-sharp border border-line dark:border-line-dark p-5">
            <p className="text-xs text-ink-dim dark:text-ink-lightDim mb-3">Built with</p>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((s) => (
                <span
                  key={s}
                  className="rounded-sharp bg-ink/5 dark:bg-white/5 px-2.5 py-1 text-xs font-mono text-ink-dim dark:text-ink-lightDim"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
