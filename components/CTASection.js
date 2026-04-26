import Link from 'next/link';

export default function CTASection({ title, description, primaryLink, primaryText, secondaryLink, secondaryText }) {
  return (
    <section className="bg-blue-600 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {title || "Ready to elevate your digital presence?"}
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-blue-100">
          {description || "Choose from our premium Next.js templates or hire me to build a custom solution tailored to your exact needs."}
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Link
            href={primaryLink || "/get-website"}
            className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-blue-600 shadow-sm hover:bg-gray-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-colors"
          >
            {primaryText || "Get a Custom Website"}
          </Link>
          <Link href={secondaryLink || "/templates"} className="text-sm font-semibold leading-6 text-white hover:text-blue-100 transition-colors">
            {secondaryText || "Browse Templates"} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
