import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'FAQ — Python Bénin',
  description:
    'Trouvez des réponses aux questions courantes sur Python Bénin, nos événements et comment contribuer.',
}

export default function FaqLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
