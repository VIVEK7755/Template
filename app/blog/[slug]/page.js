import Breadcrumbs from "@/components/Breadcrumbs";
import FAQ from "@/components/FAQ";
import { blogPosts } from "@/data/blog";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }) {
  const resolvedParams = await params;

  const post = blogPosts.find(p => p.slug === resolvedParams.slug);
  
  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      authors: [post.author]
    }
  };
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }) {
  const resolvedParams = await params;

  const post = blogPosts.find(p => p.slug === resolvedParams.slug);
  
  if (!post) {
    notFound();
  }

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Blog", href: "/blog" },
    { label: post.title }
  ];

  // Article Schema
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": post.title,
    "description": post.excerpt,
    "author": {
      "@type": "Person",
      "name": post.author
    },
    "datePublished": post.date,
    "publisher": {
      "@type": "Organization",
      "name": "JulesDev"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      
      <article className="container mx-auto px-4 py-12 max-w-4xl">
        <Breadcrumbs items={breadcrumbItems} />
        
        <header className="mb-12 border-b border-gray-200 pb-8">
          <div className="flex items-center gap-x-4 text-sm mb-6">
            <time dateTime={post.date} className="text-gray-500">
              {new Date(post.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </time>
            <span className="text-gray-300">|</span>
            <span className="text-gray-900 font-medium">{post.author}</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 mb-6">{post.title}</h1>
          <p className="text-xl text-gray-600 leading-relaxed">{post.excerpt}</p>
        </header>

        <div 
          className="prose prose-lg prose-blue max-w-none mb-16 text-gray-700"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        <div className="mt-16 bg-blue-50 rounded-2xl p-8 border border-blue-100">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Want to implement these practices faster?</h3>
          <p className="text-gray-700 mb-6">
            Check out my premium Next.js templates, pre-configured with SEO best practices, Tailwind CSS, and optimized for performance right out of the box.
          </p>
          <div className="flex gap-4">
            <Link href="/templates" className="inline-flex rounded-md bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors">
              Browse Templates
            </Link>
          </div>
        </div>

        {post.faqs && post.faqs.length > 0 && (
          <div className="mt-16">
            <FAQ faqs={post.faqs} />
          </div>
        )}
      </article>
    </>
  );
}
