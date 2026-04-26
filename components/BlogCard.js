import Link from 'next/link';

export default function BlogCard({ post }) {
  return (
    <article className="flex flex-col items-start justify-between rounded-2xl border border-gray-200 p-6 shadow-sm transition-all hover:shadow-md bg-white h-full">
      <div className="flex items-center gap-x-4 text-xs mb-4">
        <time dateTime={post.date} className="text-gray-500">
          {new Date(post.date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}
        </time>
      </div>
      <div className="group relative">
        <h3 className="mt-3 text-lg font-semibold leading-6 text-gray-900 group-hover:text-blue-600 transition-colors">
          <Link href={`/blog/${post.slug}`}>
            <span className="absolute inset-0" />
            {post.title}
          </Link>
        </h3>
        <p className="mt-5 line-clamp-3 text-sm leading-6 text-gray-600">
          {post.excerpt}
        </p>
      </div>
      <div className="relative mt-8 flex items-center gap-x-4 mt-auto pt-4 border-t border-gray-100 w-full">
        <div className="text-sm leading-6">
          <p className="font-semibold text-gray-900">
            <span className="absolute inset-0" />
            {post.author}
          </p>
        </div>
      </div>
    </article>
  );
}
