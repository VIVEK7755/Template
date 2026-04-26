export const blogPosts = [
  {
    id: "why-nextjs-for-seo",
    slug: "why-nextjs-for-seo",
    title: "Why Next.js is the Ultimate Framework for SEO in 2024",
    excerpt: "Discover how Server-Side Rendering and the Next.js App Router can skyrocket your organic traffic.",
    content: `
      <h2>The Importance of SEO in Modern Web Development</h2>
      <p>Search Engine Optimization (SEO) is no longer an afterthought; it's a critical component of any successful web application. With Next.js, building SEO-friendly sites is easier than ever.</p>
      
      <h3>Server-Side Rendering (SSR)</h3>
      <p>Unlike traditional React applications (SPAs) that render entirely in the browser, Next.js can pre-render pages on the server. This means search engine crawlers immediately see the fully formed HTML, leading to better indexing and ranking.</p>

      <h3>The App Router and Metadata API</h3>
      <p>The introduction of the App Router in Next.js 13 brought a powerful Metadata API. This allows developers to easily inject dynamic meta tags, titles, and structured data into their pages.</p>
    `,
    date: "2024-05-15",
    author: "Jane Doe",
    faqs: [
      {
        question: "Does Next.js automatically handle SEO?",
        answer: "It provides the tools, like SSR and the Metadata API, but you still need to configure titles, descriptions, and content correctly."
      }
    ]
  },
  {
    id: "tailwind-css-best-practices",
    slug: "tailwind-css-best-practices",
    title: "Tailwind CSS Best Practices for Scalable Projects",
    excerpt: "Learn how to keep your Tailwind CSS codebase clean and maintainable as your project grows.",
    content: `
      <h2>Utility-First Doesn't Mean Messy</h2>
      <p>Tailwind CSS is a utility-first framework that allows for rapid UI development. However, without discipline, your markup can become cluttered.</p>
      
      <h3>Extracting Components</h3>
      <p>When you notice repeating patterns, extract them into reusable React components. This keeps your main layout files clean and centralizes styling logic.</p>

      <h3>Using @apply Wisely</h3>
      <p>While extracting components is preferred, occasionally using the <code>@apply</code> directive in your CSS can help clean up heavily used, complex utility strings, though it should be used sparingly.</p>
    `,
    date: "2024-06-02",
    author: "John Smith",
    faqs: [
      {
        question: "Is Tailwind better than traditional CSS?",
        answer: "It depends on the project and team preferences, but Tailwind often leads to faster development and smaller CSS bundles in production."
      }
    ]
  }
];
