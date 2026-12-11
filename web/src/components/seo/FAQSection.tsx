/**
 * Reusable FAQ section for all SEO pages. Native <details> sharing one `name`
 * gives an exclusive accordion with no JS.
 */

interface FAQ {
  question: string
  answer: string
}

export function FAQSection({ faqs, title }: { faqs: FAQ[]; title?: string }) {
  return (
    <section className="faq-section seo-faq">
      <div className="container">
        <h2 className="section-title" data-anim="up">{title || 'Frequently Asked Questions'}</h2>
        <div className="faq-list" data-anim="stagger">
          {faqs.map((faq, i) => (
            <details key={i} className="faq-item" name="faq">
              <summary className="faq-question">{faq.question}</summary>
              <p className="faq-answer">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
