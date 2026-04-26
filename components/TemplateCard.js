import Link from 'next/link';
import Image from 'next/image';

export default function TemplateCard({ template }) {
  return (
    <div className="group rounded-lg border border-gray-200 bg-white shadow-sm transition-all hover:shadow-md overflow-hidden flex flex-col h-full">
      <div className="aspect-[16/9] w-full bg-gray-100 relative overflow-hidden">
        
        <Image src="/images/placeholder.jpg" alt={template.title} fill className="object-cover group-hover:scale-105 transition-transform duration-300" sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" />
        <div className="absolute inset-0 flex items-center justify-center text-gray-400 bg-gray-200 bg-opacity-80 group-hover:scale-105 transition-transform duration-300 z-10">
          [Image Placeholder: {template.title}]
        </div>
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <span className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700">
            {template.category}
          </span>
          <span className="font-semibold text-gray-900">${template.price}</span>
        </div>
        <h3 className="text-xl font-bold mb-2 text-gray-900">
          <Link href={`/template/${template.slug}`} className="hover:text-blue-600 transition-colors">
            {template.title}
          </Link>
        </h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-grow">
          {template.description}
        </p>
        <Link 
          href={`/template/${template.slug}`}
          className="mt-auto inline-flex w-full items-center justify-center rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
