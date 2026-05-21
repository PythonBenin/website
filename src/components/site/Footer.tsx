import Link from 'next/link'
import { footerNav } from './nav'

export function Footer() {
  return (
    <footer className="bg-white dark:bg-background-dark border-t border-slate-200 dark:border-slate-800 px-6 py-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-8">
        <div className="flex flex-col gap-4 max-w-sm">
          <Link href="/" className="flex items-center gap-3">
            <div className="size-8 flex items-center justify-center bg-primary rounded text-white">
              <span className="material-symbols-outlined text-xl">code</span>
            </div>
            <h2 className="text-xl font-extrabold text-primary">Python Bénin</h2>
          </Link>
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            Promouvoir le langage Python et les technologies open source au Bénin.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-10">
          <FooterColumn title="Communauté" items={footerNav.community} />
          <FooterColumn title="Ressources" items={footerNav.resources} />
          <FooterColumn title="Légal" items={footerNav.legal} />
        </div>

        <div className="flex gap-4">
          <a
            href="#"
            aria-label="Partager"
            className="size-10 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-primary hover:text-white transition-all"
          >
            <span className="material-symbols-outlined">share</span>
          </a>
          <a
            href="mailto:contact@python-benin.org"
            aria-label="Email"
            className="size-10 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-primary hover:text-white transition-all"
          >
            <span className="material-symbols-outlined">alternate_email</span>
          </a>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-100 dark:border-slate-800 text-center text-slate-400 text-xs">
        © {new Date().getFullYear()} Python Bénin. Tous droits réservés.
      </div>
    </footer>
  )
}

function FooterColumn({
  title,
  items,
}: {
  title: string
  items: { label: string; href: string }[]
}) {
  return (
    <div className="flex flex-col gap-3">
      <h4 className="font-bold text-slate-900 dark:text-white">{title}</h4>
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="text-sm text-slate-500 dark:text-slate-400 hover:text-primary"
        >
          {item.label}
        </Link>
      ))}
    </div>
  )
}
