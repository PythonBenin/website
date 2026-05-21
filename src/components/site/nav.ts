export type NavItem = { label: string; href: string }

/** Liens principaux affichés dans le header — garder concis */
export const mainNav: NavItem[] = [
  { label: 'À Propos', href: '/a-propos' },
  { label: 'Événements', href: '/evenements' },
  { label: 'Meetups', href: '/meetups' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

/** Liens du footer — organisés par catégorie, plus complet */
export const footerNav = {
  community: [
    { label: 'À Propos', href: '/a-propos' },
    { label: 'Adhésion & Partenaires', href: '/adhesion' },
    { label: 'Code de Conduite', href: '/code-de-conduite' },
    { label: 'Événements', href: '/evenements' },
  ],
  resources: [
    { label: 'Meetups & Replays', href: '/meetups' },
    { label: 'Code Challenges', href: '/code-challenges' },
    { label: 'Discutons !', href: '/discutons' },
    { label: 'PySwirl Datalabs', href: '/pyswirl' },
    { label: 'Ressources & Galerie', href: '/ressources' },
    { label: 'Blog', href: '/blog' },
    { label: 'Recrutement', href: '/recrutement' },
    { label: 'FAQ', href: '/faq' },
  ],
  legal: [
    { label: 'Code de Conduite', href: '/code-de-conduite' },
    { label: 'Contact', href: '/contact' },
  ],
}
