import ProjectsGrid from "@/components/projects/ProjectsGrid";
import SectionKicker from "@/components/ui/SectionKicker";

export const metadata = {
  title: "Projects",
  description: "Admin panels, dashboards and internal tools designed and built by Kiln Digital.",
};

export default function ProjectsPage() {
  return (
    <div className="container-page py-16">
      <div className="max-w-xl mb-10">
        <SectionKicker>Portfolio</SectionKicker>
        <h1 className="font-display text-4xl font-medium text-ink dark:text-ink-light">
          Selected work
        </h1>
        <p className="mt-3 text-ink-dim dark:text-ink-lightDim">
          A mix of admin panels, dashboards and internal tools we've designed and built.
        </p>
      </div>
      <ProjectsGrid />
    </div>
  );
}
