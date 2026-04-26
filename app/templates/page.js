import TemplateCard from "@/components/TemplateCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import { templates, categories } from "@/data/templates";
import Link from "next/link";

export const metadata = {
  title: "All Templates",
  description: "Browse all premium Next.js templates for SaaS, AI startups, and portfolios.",
};

export default function TemplatesPage() {
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Templates" }
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <Breadcrumbs items={breadcrumbItems} />
      
      <div className="mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 mb-4">All Templates</h1>
        <p className="text-lg text-gray-600 max-w-2xl">
          Discover our collection of production-ready Next.js templates designed to help you build faster.
        </p>
      </div>

      <div className="mb-12 flex gap-4 overflow-x-auto pb-4">
        <Link href="/templates" className="px-4 py-2 rounded-full bg-blue-600 text-white font-medium text-sm whitespace-nowrap">
          All
        </Link>
        {categories.map(category => (
          <Link 
            key={category.id} 
            href={`/templates/${category.slug}`}
            className="px-4 py-2 rounded-full bg-gray-100 text-gray-800 hover:bg-gray-200 font-medium text-sm transition-colors whitespace-nowrap"
          >
            {category.name}
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {templates.map(template => (
          <TemplateCard key={template.id} template={template} />
        ))}
      </div>
    </div>
  );
}
