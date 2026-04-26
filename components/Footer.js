import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t bg-gray-50 mt-auto">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <span className="text-xl font-bold tracking-tight">Jules<span className="text-blue-600">Dev</span></span>
            </Link>
            <p className="text-sm text-gray-500 mb-4">
              Professional web development services and premium Next.js templates for modern businesses.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4 text-gray-900">Templates</h3>
            <ul className="space-y-3">
              <li><Link href="/templates/saas" className="text-sm text-gray-500 hover:text-blue-600">SaaS Dashboards</Link></li>
              <li><Link href="/templates/ai-startup" className="text-sm text-gray-500 hover:text-blue-600">AI Startups</Link></li>
              <li><Link href="/templates/portfolio" className="text-sm text-gray-500 hover:text-blue-600">Portfolios</Link></li>
              <li><Link href="/templates" className="text-sm text-gray-500 hover:text-blue-600">View All</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4 text-gray-900">Services & Info</h3>
            <ul className="space-y-3">
              <li><Link href="/hire-me" className="text-sm text-gray-500 hover:text-blue-600">Hire Me</Link></li>
              <li><Link href="/get-website" className="text-sm text-gray-500 hover:text-blue-600">Get a Custom Website</Link></li>
              <li><Link href="/blog" className="text-sm text-gray-500 hover:text-blue-600">Blog</Link></li>
              <li><Link href="/contact" className="text-sm text-gray-500 hover:text-blue-600">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4 text-gray-900">Connect</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-gray-500 hover:text-blue-600">Twitter</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-blue-600">GitHub</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-blue-600">LinkedIn</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-200 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-500">© {new Date().getFullYear()} JulesDev. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
