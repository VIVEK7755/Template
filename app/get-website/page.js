import Breadcrumbs from "@/components/Breadcrumbs";
import Link from "next/link";

export const metadata = {
  title: "Get a Custom Website",
  description: "Start your project today with our custom web development services.",
};

export default function GetWebsitePage() {
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Get a Website" }
  ];

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <Breadcrumbs items={breadcrumbItems} />
      
      <div className="text-center mb-16">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 mb-6">Start Your Project</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Choose the path that works best for your timeline and budget.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {/* Option 1: Templates */}
        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm flex flex-col">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Fast Track</h2>
          <p className="text-gray-500 mb-6 border-b border-gray-100 pb-6">Perfect for startups that need to launch yesterday.</p>
          
          <ul className="space-y-4 mb-8 flex-grow">
            <li className="flex items-center gap-3">
              <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              <span className="text-gray-700">Choose a premium template</span>
            </li>
            <li className="flex items-center gap-3">
              <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              <span className="text-gray-700">Instant access to source code</span>
            </li>
            <li className="flex items-center gap-3">
              <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              <span className="text-gray-700">One-time payment</span>
            </li>
          </ul>
          
          <div className="text-center">
            <p className="text-lg font-bold text-gray-900 mb-4">Starting at $29</p>
            <Link href="/templates" className="block w-full rounded-md bg-white border-2 border-blue-600 px-4 py-3 text-sm font-semibold text-blue-600 shadow-sm hover:bg-blue-50 transition-colors">
              Browse Templates
            </Link>
          </div>
        </div>

        {/* Option 2: Custom */}
        <div className="rounded-2xl border-2 border-blue-600 bg-white p-8 shadow-md flex flex-col relative">
          <div className="absolute top-0 right-6 transform -translate-y-1/2">
            <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">Popular</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Custom Build</h2>
          <p className="text-gray-500 mb-6 border-b border-gray-100 pb-6">For businesses that need a unique, scalable solution.</p>
          
          <ul className="space-y-4 mb-8 flex-grow">
            <li className="flex items-center gap-3">
              <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              <span className="text-gray-700">100% Custom Design & Dev</span>
            </li>
            <li className="flex items-center gap-3">
              <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              <span className="text-gray-700">Advanced API Integrations</span>
            </li>
            <li className="flex items-center gap-3">
              <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              <span className="text-gray-700">Dedicated Project Management</span>
            </li>
          </ul>
          
          <div className="text-center">
            <p className="text-lg font-bold text-gray-900 mb-4">Let&apos;s Discuss</p>
            <Link href="/hire-me" className="block w-full rounded-md bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 transition-colors">
              Request a Quote
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
