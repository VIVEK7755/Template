import BlogCard from "@/components/BlogCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import { blogPosts } from "@/data/blog";

export const metadata = {
  title: "Blog",
  description: "Read the latest articles on Next.js, React, Tailwind CSS, and modern web development.",
};

export default function BlogIndexPage() {
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Blog" }
  ];

  return (
    <div className="container mx-auto px-4 py-12 max-w-7xl">
      <Breadcrumbs items={breadcrumbItems} />
      
      <div className="mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 mb-4">Blog</h1>
        <p className="text-lg text-gray-600 max-w-2xl">
          Insights, tutorials, and deep dives into the world of frontend development, SEO, and performance optimization.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.map(post => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
