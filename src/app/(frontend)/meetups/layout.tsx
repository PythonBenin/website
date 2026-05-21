import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Meetups & Replays — Python Bénin',
  description:
    'Retrouvez toutes les sessions communautaires Python Bénin en replay : Code Challenges, Discutons entre Dev et PySwirl Datalabs.',
}

export default function MeetupsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
