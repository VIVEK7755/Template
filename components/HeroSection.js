import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="relative isolate pt-14 dark:bg-gray-900 bg-white">
      <div className="py-24 sm:py-32 lg:pb-40">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <div className="mx-auto max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-6xl">
              High-Performance Next.js Templates & Custom Development
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
              Launch your startup faster with production-ready templates, or hire me to build a blazingly fast, SEO-optimized web application from scratch.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                href="/templates"
                className="rounded-md bg-blue-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors"
              >
                Browse Templates
              </Link>
              <Link href="/hire-me" className="text-sm font-semibold leading-6 text-gray-900 dark:text-white hover:text-blue-600 transition-colors">
                Hire Me <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
