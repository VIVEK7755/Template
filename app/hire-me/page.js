import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata = {
  title: "Hire Me - Freelance Next.js Developer",
  description: "Looking for a freelance Next.js developer? I specialize in building fast, scalable, and SEO-optimized web applications.",
};

export default function HireMePage() {
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Hire Me" }
  ];

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <Breadcrumbs items={breadcrumbItems} />
      
      <div className="mb-12 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 mb-6">Let&apos;s Build Something Great</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          I&apos;m a specialized frontend developer focusing on Next.js, React, and Tailwind CSS. Whether you need a simple landing page or a complex SaaS dashboard, I can help.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">My Services</h2>
          <ul className="space-y-4">
            <li className="flex gap-3">
              <svg className="w-6 h-6 text-blue-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              <div>
                <h3 className="font-semibold text-gray-900">Custom Next.js Development</h3>
                <p className="text-sm text-gray-600">From scratch development tailored exactly to your business needs.</p>
              </div>
            </li>
            <li className="flex gap-3">
              <svg className="w-6 h-6 text-blue-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              <div>
                <h3 className="font-semibold text-gray-900">Template Customization</h3>
                <p className="text-sm text-gray-600">Bought a template but need help making it yours? I&apos;ve got you covered.</p>
              </div>
            </li>
            <li className="flex gap-3">
              <svg className="w-6 h-6 text-blue-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              <div>
                <h3 className="font-semibold text-gray-900">Performance Optimization</h3>
                <p className="text-sm text-gray-600">Audit and improve your existing React/Next.js application&apos;s Core Web Vitals.</p>
              </div>
            </li>
          </ul>
        </div>

        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Send an Inquiry</h2>
          <form className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input type="text" id="name" className="w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500" placeholder="John Doe" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input type="email" id="email" className="w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500" placeholder="john@example.com" />
            </div>
            <div>
              <label htmlFor="project" className="block text-sm font-medium text-gray-700 mb-1">Project Details</label>
              <textarea id="project" rows="4" className="w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500" placeholder="Tell me about your project..."></textarea>
            </div>
            <button type="button" className="w-full rounded-md bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors">
              Submit Request
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
