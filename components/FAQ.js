export default function FAQ({ faqs }) {
  if (!faqs || faqs.length === 0) return null;

  // Generate JSON-LD for FAQs
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <section className="py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="mx-auto max-w-4xl divide-y divide-gray-900/10">
        <h2 className="text-2xl font-bold leading-10 tracking-tight text-gray-900 mb-6">Frequently asked questions</h2>
        <dl className="space-y-6 divide-y divide-gray-900/10">
          {faqs.map((faq, index) => (
            <div key={index} className="pt-6">
              <dt>
                <h3 className="text-lg font-semibold leading-7 text-gray-900">{faq.question}</h3>
              </dt>
              <dd className="mt-2 pr-12">
                <p className="text-base leading-7 text-gray-600">{faq.answer}</p>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
