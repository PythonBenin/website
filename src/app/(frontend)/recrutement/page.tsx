'use client'

import React, { useState } from 'react'
import Link from 'next/link'

export default function RecrutementPage() {
  const [search, setSearch] = useState('')
  const [activeFilter, setActiveFilter] = useState('Tout')
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false)

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setNewsletterSubmitted(true)
  }

  const jobs = [
    {
      badges: [
        { text: 'Nouveau', bg: 'bg-emerald-100 text-emerald-700' },
        { text: 'CDI', bg: 'bg-primary/10 text-primary' },
      ],
      title: "Senior Python Backend Engineer",
      company: "Tech Solutions Bénin",
      location: "Cotonou, Bénin",
      salary: "800k - 1.2M CFA / mois",
      tags: ['Django', 'PostgreSQL', 'Docker'],
      posted: "Publié il y a 2 heures",
      type: 'Cotonou'
    },
    {
      badges: [
        { text: 'Full Remote', bg: 'bg-blue-100 text-blue-700' },
        { text: 'Freelance', bg: 'bg-primary/10 text-primary' },
      ],
      title: "Python Developer (Data Science focus)",
      company: "DataSense AI",
      location: "Télétravail",
      salary: "6 mois+",
      salaryIcon: "schedule",
      tags: ['Pandas', 'FastAPI', 'NumPy'],
      posted: "Publié hier",
      type: 'Remote'
    },
    {
      badges: [{ text: 'CDD', bg: 'bg-primary/10 text-primary' }],
      title: "Développeur Fullstack (Python/React)",
      company: "Digital Agency",
      location: "Abomey-Calavi, Bénin",
      tags: ['Python', 'React', 'AWS'],
      posted: "Publié il y a 3 jours",
      type: 'Cotonou'
    }
  ]

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(search.toLowerCase()) || 
                         job.company.toLowerCase().includes(search.toLowerCase())
    const matchesFilter = activeFilter === 'Tout' || job.type === activeFilter || (activeFilter === 'Remote' && job.location === 'Télétravail')
    return matchesSearch && matchesFilter
  })

  return (
    <div className="flex flex-col items-center">
      <div className="flex flex-col max-w-7xl w-full px-6 py-12 gap-16">
        {/* Header Section */}
        <section className="flex flex-col md:flex-row justify-between items-end gap-10">
          <div className="flex flex-col gap-6 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-widest w-fit">
              Carrières
            </div>
            <h1 className="text-slate-900 dark:text-white text-5xl md:text-7xl font-black leading-tight tracking-tight">
              Trouvez votre prochain <span className="text-primary italic">défi</span> Python
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg md:text-xl leading-relaxed">
              Rejoignez les meilleures entreprises de l&apos;écosystème tech béninois. 
              Django, FastAPI, Data Science ou Intelligence Artificielle.
            </p>
          </div>
          <button className="flex items-center gap-3 px-8 py-4 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/20 hover:scale-105 transition-all uppercase tracking-widest text-xs">
            <span className="material-symbols-outlined text-xl">add_circle</span>
            Publier une offre
          </button>
        </section>

        {/* Search & Filters */}
        <div className="flex flex-col gap-8 bg-white dark:bg-slate-900 p-8 rounded-[40px] shadow-sm border border-slate-100 dark:border-slate-800">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 flex items-center pl-6 pointer-events-none text-slate-400 group-focus-within:text-primary transition-colors">
              <span className="material-symbols-outlined text-2xl">search</span>
            </div>
            <input
              className="block w-full h-16 pl-16 pr-6 bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 rounded-3xl focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-slate-900 dark:text-white font-medium outline-none"
              placeholder="Rechercher un poste, une techno ou une entreprise..."
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex flex-wrap gap-3">
            {['Tout', 'Remote', 'Cotonou', 'Freelance'].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`flex h-12 items-center justify-center rounded-2xl px-8 text-xs font-black uppercase tracking-widest transition-all ${
                  activeFilter === filter
                    ? 'bg-primary text-white shadow-xl shadow-primary/20'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Job Listings Grid */}
        <div className="space-y-12">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-black text-slate-900 dark:text-white">
              Dernières opportunités ({filteredJobs.length})
            </h3>
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-500">
              Trier par: <span className="text-primary cursor-pointer hover:underline">Récents</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job, i) => (
                <JobCard key={i} {...job} />
              ))
            ) : (
              <div className="text-center py-20 bg-slate-50 dark:bg-slate-900/50 rounded-[40px] border-2 border-dashed border-slate-200 dark:border-slate-800">
                <span className="material-symbols-outlined text-6xl text-slate-300 mb-4">search_off</span>
                <p className="text-slate-500 font-bold">Aucune offre ne correspond à votre recherche.</p>
              </div>
            )}
          </div>
        </div>

        {/* Post a Job Section */}
        <section className="rounded-[40px] bg-slate-900 dark:bg-primary p-12 md:p-20 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 size-80 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="flex flex-col gap-6 text-white max-w-2xl text-center lg:text-left">
              <h3 className="text-4xl md:text-5xl font-black leading-tight">Vous recrutez des talents Python ?</h3>
              <p className="text-lg text-slate-300 leading-relaxed">
                Mettez votre offre en avant auprès de la communauté la plus qualifiée du Bénin. Touchez des experts passionnés.
              </p>
              <div className="flex flex-wrap gap-6 justify-center lg:justify-start">
                {['Visibilité ciblée', 'Candidats qualifiés', 'Support local'].map(benefit => (
                  <div key={benefit} className="flex items-center gap-2 text-xs font-black uppercase tracking-widest">
                    <span className="material-symbols-outlined text-emerald-400 text-lg">check_circle</span>
                    {benefit}
                  </div>
                ))}
              </div>
            </div>
            <button className="bg-white text-slate-900 px-10 py-5 rounded-2xl font-black uppercase tracking-widest hover:scale-105 transition-all shadow-xl shadow-black/20 shrink-0">
              Publier maintenant
            </button>
          </div>
        </section>

        {/* Newsletter */}
        <section className="bg-white dark:bg-slate-900 rounded-[40px] p-12 md:p-20 border border-slate-100 dark:border-slate-800 shadow-sm text-center space-y-8">
          <div className="size-20 bg-primary/10 rounded-[32px] flex items-center justify-center text-primary mx-auto shadow-inner">
            <span className="material-symbols-outlined text-4xl">mail</span>
          </div>
          <div className="space-y-4 max-w-2xl mx-auto">
            <h4 className="text-3xl font-black text-slate-900 dark:text-white">Ne manquez aucune opportunité</h4>
            <p className="text-slate-500 dark:text-slate-400 text-lg">
              Recevez chaque semaine les meilleures offres d&apos;emploi Python directement dans votre boîte mail.
            </p>
          </div>
          {newsletterSubmitted ? (
            <div className="animate-in fade-in zoom-in duration-500 bg-emerald-50 dark:bg-emerald-500/10 p-6 rounded-3xl border border-emerald-100 dark:border-emerald-500/20 max-w-md mx-auto">
              <p className="text-emerald-700 dark:text-emerald-400 font-black uppercase tracking-widest text-xs">C&apos;est noté ! À très vite dans votre boîte mail.</p>
            </div>
          ) : (
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row w-full max-w-xl gap-4 mx-auto">
              <input
                className="flex-1 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-6 h-16 focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all dark:text-white font-medium"
                placeholder="votre@email.com"
                required
                type="email"
              />
              <button className="bg-primary text-white px-10 h-16 rounded-2xl font-black uppercase tracking-widest hover:shadow-xl hover:shadow-primary/20 transition-all">
                S&apos;inscrire
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  )
}

function JobCard({
  badges,
  title,
  company,
  location,
  salary,
  salaryIcon,
  tags,
  posted,
}: {
  badges: { text: string; bg: string }[]
  title: string
  company: string
  location: string
  salary?: string
  salaryIcon?: string
  tags: string[]
  posted: string
}) {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-8 rounded-[32px] bg-white dark:bg-slate-900 p-8 shadow-sm border border-slate-100 dark:border-slate-800 hover:border-primary dark:hover:border-primary transition-all group cursor-pointer">
      <div className="flex flex-col gap-6 flex-1 w-full">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            {badges.map((badge) => (
              <span
                key={badge.text}
                className={`px-3 py-1 rounded-full ${badge.bg} text-[10px] font-black uppercase tracking-widest`}
              >
                {badge.text}
              </span>
            ))}
          </div>
          <h4 className="text-slate-900 dark:text-white text-2xl font-black group-hover:text-primary transition-colors">
            {title}
          </h4>
          <div className="flex flex-wrap items-center gap-6 text-slate-500 dark:text-slate-400 text-sm font-bold">
            <span className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-xl">apartment</span> {company}
            </span>
            <span className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-xl">location_on</span> {location}
            </span>
            {salary && (
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-xl">
                  {salaryIcon || 'payments'}
                </span>{' '}
                {salary}
              </span>
            )}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-4 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl text-slate-600 dark:text-slate-300 text-[10px] font-black uppercase tracking-widest border border-slate-100 dark:border-slate-700"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
      <div className="flex flex-col items-center md:items-end gap-4 w-full md:w-fit">
         <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest italic">{posted}</p>
         <button className="w-full md:w-fit px-8 py-4 bg-slate-900 dark:bg-slate-800 text-white font-black rounded-2xl hover:bg-primary transition-all uppercase tracking-widest text-xs flex items-center justify-center gap-2">
            Postuler
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
         </button>
      </div>
    </div>
  )
}
