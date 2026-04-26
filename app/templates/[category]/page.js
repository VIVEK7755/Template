import TemplateCard from "@/components/TemplateCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import { templates, categories } from "@/data/templates";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }) {
  const resolvedParams = await params;

  const category = categories.find(c => c.slug === resolvedParams.category);
  
  if (!category) {
    return {
      title: "Category Not Found",
    };
  }

  return {
    title: `${category.name} Templates`,
    description: category.description,
  };
}

// Generate static params for all categories
export function generateStaticParams() {
  return categories.map((category) => ({
    category: category.slug,
  }));
}

export default async function CategoryPage({ params }) {
  const resolvedParams = await params;

  const category = categories.find(c => c.slug === resolvedParams.category);
  
  if (!category) {
    notFound();
  }

  const categoryTemplates = templates.filter(t => t.category === resolvedParams.category);

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Templates", href: "/templates" },
    { label: category.name }
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <Breadcrumbs items={breadcrumbItems} />
      
      <div className="mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 mb-4">{category.name} Templates</h1>
        <p className="text-lg text-gray-600 max-w-2xl">
          {category.description}
        </p>
      </div>

      <div className="mb-12 flex gap-4 overflow-x-auto pb-4">
        <Link href="/templates" className="px-4 py-2 rounded-full bg-gray-100 text-gray-800 hover:bg-gray-200 font-medium text-sm transition-colors whitespace-nowrap">
          All
        </Link>
        {categories.map(c => (
          <Link 
            key={c.id} 
            href={`/templates/${c.slug}`}
            className={`px-4 py-2 rounded-full font-medium text-sm whitespace-nowrap transition-colors ${
              c.slug === resolvedParams.category 
                ? "bg-blue-600 text-white" 
                : "bg-gray-100 text-gray-800 hover:bg-gray-200"
            }`}
          >
            {c.name}
          </Link>
        ))}
      </div>

      {categoryTemplates.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categoryTemplates.map(template => (
            <TemplateCard key={template.id} template={template} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-gray-50 rounded-2xl border border-gray-200">
          <p className="text-gray-500">No templates found in this category yet.</p>
        </div>
      )}
    </div>
  );
}
