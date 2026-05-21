import Link from 'next/link'
import { mainNav } from './nav'

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="size-10 flex items-center justify-center bg-primary rounded-lg text-white">
            <span className="material-symbols-outlined text-3xl">code</span>
          </div>
          <div className="flex flex-col">
            <h2 className="text-xl font-extrabold leading-none tracking-tight text-primary">
              Python <span className="text-accent-yellow">Bénin</span>
            </h2>
            <span className="text-[10px] uppercase tracking-widest font-bold opacity-70">
              Communauté Locale
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-slate-700 dark:text-slate-300 text-sm font-semibold hover:text-primary transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href="/adhesion"
            className="hidden sm:flex items-center justify-center rounded-lg h-11 px-6 bg-primary text-white text-sm font-bold transition-transform hover:scale-105 active:scale-95 shadow-lg shadow-primary/25"
          >
            Rejoindre
          </Link>
        </div>
      </div>
    </header>
  )
}
