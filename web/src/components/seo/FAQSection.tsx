/**
 * Reusable FAQ section component for all SEO pages.
 */

interface FAQ {
  question: string
  answer: string
}

export function FAQSection({ faqs, title }: { faqs: FAQ[]; title?: string }) {
  return (
    <section className="faq-section">
      <div className="container">
        <h2 className="section-title">{title || 'Frequently Asked Questions'}</h2>
        <div className="faq-list">
          {faqs.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary className="faq-question">{faq.question}</summary>
              <p className="faq-answer">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
