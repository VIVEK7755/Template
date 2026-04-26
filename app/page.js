import HeroSection from "@/components/HeroSection";
import CategoryGrid from "@/components/CategoryGrid";
import TemplateCard from "@/components/TemplateCard";
import BlogCard from "@/components/BlogCard";
import CTASection from "@/components/CTASection";
import { templates, categories } from "@/data/templates";
import { blogPosts } from "@/data/blog";

export const metadata = {
  title: "JulesDev - Premium Next.js Templates & Custom Web Development",
  description: "Launch your startup faster with production-ready Next.js templates, or hire me to build a blazingly fast, SEO-optimized web application from scratch.",
};

export default function Home() {
  const featuredTemplates = templates.slice(0, 3);
  const recentPosts = blogPosts.slice(0, 2);

  return (
    <>
      <HeroSection />
      
      <CategoryGrid categories={categories} />

      {/* Featured Templates Section */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Featured Templates</h2>
            <p className="mt-2 text-lg leading-8 text-gray-600">
              Production-ready, highly customizable, and designed for conversion.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredTemplates.map(template => (
              <TemplateCard key={template.id} template={template} />
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Why Choose JulesDev?</h2>
            <p className="mt-2 text-lg leading-8 text-gray-600">
              Built with modern tech stacks focusing on performance and DX.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 border border-gray-100 rounded-2xl bg-gray-50">
              <h3 className="text-xl font-semibold mb-3">SEO Optimized</h3>
              <p className="text-gray-600">Built-in best practices for SEO including Meta tags, semantic HTML, and JSON-LD structured data support.</p>
            </div>
            <div className="p-6 border border-gray-100 rounded-2xl bg-gray-50">
              <h3 className="text-xl font-semibold mb-3">Performance First</h3>
              <p className="text-gray-600">Leveraging Next.js App Router, React Server Components, and optimized images for perfect Core Web Vitals.</p>
            </div>
            <div className="p-6 border border-gray-100 rounded-2xl bg-gray-50">
              <h3 className="text-xl font-semibold mb-3">Clean Code</h3>
              <p className="text-gray-600">Functional components, modern React patterns, and strict ESLint rules ensure your codebase remains maintainable.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 sm:py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">How It Works</h2>
            <p className="mt-2 text-lg leading-8 text-gray-600">
              Simple steps to get your project up and running.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 text-blue-600 text-xl font-bold mx-auto mb-4">1</div>
              <h3 className="text-xl font-semibold mb-2">Choose a Template</h3>
              <p className="text-gray-600">Browse our collection and find the perfect match for your needs.</p>
            </div>
            <div>
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 text-blue-600 text-xl font-bold mx-auto mb-4">2</div>
              <h3 className="text-xl font-semibold mb-2">Customize</h3>
              <p className="text-gray-600">Clone the repo and start modifying colors, content, and layout with Tailwind CSS.</p>
            </div>
            <div>
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 text-blue-600 text-xl font-bold mx-auto mb-4">3</div>
              <h3 className="text-xl font-semibold mb-2">Deploy</h3>
              <p className="text-gray-600">Push to Vercel or any other provider and go live in minutes.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Preview Section */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Latest from the Blog</h2>
            <p className="mt-2 text-lg leading-8 text-gray-600">
              Insights, tutorials, and tips on modern web development.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {recentPosts.map(post => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
