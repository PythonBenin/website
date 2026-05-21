import React from 'react'
import { Plus_Jakarta_Sans } from 'next/font/google'

import { Header } from '@/components/site/Header'
import { Footer } from '@/components/site/Footer'
import './styles.css'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
})

export const metadata = {
  title: 'Python Bénin — La Maison des Pythonistes',
  description:
    'Communauté des développeurs Python du Bénin. Apprenez, partagez et bâtissez le futur technologique ensemble.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={jakarta.variable}>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-display bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 antialiased">
        <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  )
}
