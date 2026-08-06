import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

const CATEGORIES = ["Product", "Design", "Engineering", "Ops"];

async function getPost(id) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) return null;
  return res.json();
}

async function getComments(id) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) return [];
  return res.json();
}

export async function generateMetadata({ params }) {
  const post = await getPost(params.id);
  if (!post) return { title: "Article not found" };
  return {
    title: post.title,
    description: post.body.slice(0, 140),
  };
}

export default async function BlogPostPage({ params }) {
  const post = await getPost(params.id);
  if (!post) notFound();
  const comments = await getComments(params.id);

  return (
    <div className="container-page py-16">
      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 text-xs text-ink-dim dark:text-ink-lightDim hover:text-ink dark:hover:text-ink-light mb-6"
      >
        <ArrowLeft size={13} /> Back to blog
      </Link>

      <div className="max-w-2xl">
        <p className="text-xs font-mono text-accent mb-2">
          {CATEGORIES[post.userId % CATEGORIES.length]}
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-medium leading-tight text-ink dark:text-ink-light capitalize">
          {post.title}
        </h1>

        <div className="relative aspect-[16/9] rounded-sharp overflow-hidden bg-ink/5 dark:bg-white/5 mt-8">
          <Image
            src={`https://picsum.photos/seed/post-${post.id}/1000/560`}
            alt={post.title}
            fill
            sizes="(max-width: 768px) 100vw, 700px"
            className="object-cover"
            priority
          />
        </div>

        <p className="mt-8 text-ink-dim dark:text-ink-lightDim leading-relaxed whitespace-pre-line">
          {post.body}
        </p>

        <div className="mt-14 border-t border-line dark:border-line-dark pt-8">
          <p className="text-sm font-medium text-ink dark:text-ink-light mb-5">
            Comments ({comments.length})
          </p>
          <div className="space-y-5">
            {comments.slice(0, 5).map((c) => (
              <div key={c.id} className="rounded-sharp border border-line dark:border-line-dark p-4">
                <p className="text-xs font-medium text-ink dark:text-ink-light">{c.name}</p>
                <p className="text-xs text-ink-dim dark:text-ink-lightDim mt-0.5">{c.email}</p>
                <p className="mt-2 text-sm text-ink-dim dark:text-ink-lightDim leading-relaxed">
                  {c.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
