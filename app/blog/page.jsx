import BlogList from "@/components/blog/BlogList";
import SectionKicker from "@/components/ui/SectionKicker";

export const metadata = {
  title: "Blog",
  description: "Notes on building admin panels, dashboards and internal software.",
};

export default function BlogPage() {
  return (
    <div className="container-page py-16">
      <div className="max-w-xl mb-10">
        <SectionKicker>Blog</SectionKicker>
        <h1 className="font-display text-4xl font-medium text-ink dark:text-ink-light">
          Notes on building internal software
        </h1>
        <p className="mt-3 text-ink-dim dark:text-ink-lightDim">
          Short write-ups from the studio — mostly about admin panels, dashboards and the
          decisions behind them.
        </p>
      </div>
      <BlogList />
    </div>
  );
}
