import Link from 'next/link'

export type BreadcrumbItem = {
  label: string
  href: string
}

export function Breadcrumbs({ items, onPhoto = false }: { items: BreadcrumbItem[]; onPhoto?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className={onPhoto ? 'font-sans text-sm' : 'font-sans text-xs uppercase tracking-widest'}>
      <ol className={`flex flex-wrap items-center gap-2 ${onPhoto ? 'text-cream/80' : 'text-muted-foreground'}`}>
        {items.map((item, index) => {
          const isCurrent = index === items.length - 1

          return (
            <li
              key={item.href}
              // The page title stands right below, so phones skip repeating it.
              className={`items-center gap-2 ${onPhoto && isCurrent ? 'hidden sm:flex' : 'flex'}`}
            >
              {index > 0 && <span aria-hidden="true">/</span>}
              {isCurrent ? (
                <span aria-current="page" className={onPhoto ? 'text-cream' : 'text-foreground'}>
                  {item.label}
                </span>
              ) : (
                <Link href={item.href} className="transition-colors hover:text-gold">
                  {item.label}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
