/**
 * SEO Breadcrumbs with JSON-LD markup.
 */
import Link from 'next/link'
import { SITE_URL } from '@/lib/config'
import { BreadcrumbJsonLd } from './JsonLd'

interface BreadcrumbItem {
  label: string
  href: string
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  const fullItems = [{ label: 'Home', href: '/' }, ...items]
  const jsonLdItems = fullItems.map(item => ({
    name: item.label,
    url: `${SITE_URL}${item.href}`,
  }))

  return (
    <>
      <BreadcrumbJsonLd items={jsonLdItems} />
      <nav aria-label="Breadcrumb" className="breadcrumbs">
        <ol>
          {fullItems.map((item, i) => (
            <li key={item.href}>
              {i < fullItems.length - 1 ? (
                <>
                  <Link href={item.href}>{item.label}</Link>
                  <span className="separator" aria-hidden="true">›</span>
                </>
              ) : (
                <span aria-current="page">{item.label}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  )
}
