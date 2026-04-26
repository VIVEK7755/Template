import Link from 'next/link';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-xl font-bold tracking-tight">Jules<span className="text-blue-600">Dev</span></span>
        </Link>
        
        <nav className="hidden md:flex gap-6">
          <Link href="/templates" className="text-sm font-medium hover:text-blue-600 transition-colors">Templates</Link>
          <Link href="/blog" className="text-sm font-medium hover:text-blue-600 transition-colors">Blog</Link>
          <Link href="/contact" className="text-sm font-medium hover:text-blue-600 transition-colors">Contact</Link>
        </nav>
        
        <div className="flex items-center gap-4">
          <Link href="/hire-me" className="hidden md:inline-flex text-sm font-medium hover:text-blue-600 transition-colors">
            Hire Me
          </Link>
          <Link href="/get-website" className="inline-flex h-9 items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-700 disabled:pointer-events-none disabled:opacity-50">
            Get a Website
          </Link>
        </div>
      </div>
    </header>
  );
}
