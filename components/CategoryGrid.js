import Link from 'next/link';

export default function CategoryGrid({ categories }) {
  if (!categories || categories.length === 0) return null;

  return (
    <section className="py-16 sm:py-24 bg-gray-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Browse by Category</h2>
          <p className="mt-2 text-lg leading-8 text-gray-600">
            Find the perfect starting point for your next project.
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-6 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {categories.map((category) => (
            <Link key={category.id} href={`/templates/${category.slug}`} className="group relative rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-all hover:shadow-md hover:border-blue-200">
              <h3 className="text-lg font-semibold leading-8 tracking-tight text-gray-900 group-hover:text-blue-600 transition-colors">
                {category.name}
              </h3>
              <p className="mt-4 text-base leading-7 text-gray-600">
                {category.description}
              </p>
              <div className="mt-6 flex items-center gap-x-2 text-sm font-semibold leading-6 text-blue-600">
                View Templates <span aria-hidden="true">→</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
