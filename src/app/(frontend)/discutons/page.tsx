'use client'

import React from 'react'
import Link from 'next/link'

const videos = [
  {
    id: 'video-2',
    title: 'Carrières Python au Bénin : Remote, Freelance ou Startup ?',
    category: 'discutons',
    duration: '58min',
    date: '21 Avr 2024',
    views: '890',
    speakers: ['Amina D.', 'Grace A.', 'Lucia D.'],
    thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAs3g1uKk0fhQlNywVTag3YxiQyjS6jwCjueT4oytq4Cz927dAjxP9tjHI6CQ0ivwvZBYqsoB6ruCqdaZnDQWDcjtCXmE3OOEn94gmx3kpT7TekO-oQkAIQmK53tye-aKnOTq230wgzjB8ASCcSDcyf97nB-aQ7t0FfHusw1UaNYD0qSNJkNjPlLiI6p6LS56eppzs8rhIaXKaI7_P8WqsSr0-50xS4Qw2eLZG-tK7vei8DSlulfwve6646mySJ-rVyAyag75avk00',
  },
  {
    id: 'video-5',
    title: 'L\'IA générative en Afrique : État des lieux et opportunités',
    category: 'discutons',
    duration: '1h 10min',
    date: '31 Mars 2024',
    views: '3.4k',
    speakers: ['Marc S.', 'Amina D.'],
    thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDGqOXFsFCpl--bDpB3dGRThDu-WdOGXPXG7kYANWdRDGDCtZFUf5ykz6HOxcPAakPfNJnR83O4ndRThM9n49IWj71PV-C1BXP6i-1x0TCWSO9otjWHFtB4BUUH0ty7_VmgVCu5dWRfsVNe9rJYRbWtEXpKsx-gX8PYXi1fGuXS6yvyFD_xFj6taNoElv2yneH8BIcmb6-uww-7JH817h9WxsHh3vDFpKj04HzeuL6hHMsvlbnwD6UgJBvQcJpIaERYrXYQ3kEw8b8',
  },
]

export default function DiscutonsPage() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full bg-slate-900 py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-50">
            <div className="absolute bottom-0 left-0 size-96 bg-accent-yellow/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-yellow/10 text-accent-yellow text-[10px] font-black uppercase tracking-widest w-fit border border-accent-yellow/20">
              Table Ronde
            </div>
            <h1 className="text-white text-5xl md:text-8xl font-black leading-tight tracking-tight uppercase">
              Discutons <span className="text-accent-yellow italic">entre Dev</span>
            </h1>
            <p className="text-slate-400 text-lg md:text-xl max-w-2xl leading-relaxed mt-6">
              Échanges à bâtons rompus sur les carrières, les technos et l&apos;avenir du dev au Bénin. Pas de code, juste de l&apos;expérience partagée.
            </p>
            <div className="flex flex-wrap gap-6 pt-4">
               <Link href="/contact" className="flex items-center gap-3 bg-primary text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:scale-105 transition-all shadow-xl shadow-primary/20">
                  <span className="material-symbols-outlined">mic</span>
                  Proposer un sujet
               </Link>
               <Link href="/meetups" className="flex items-center gap-3 bg-white/10 text-white border border-white/20 px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-white/20 transition-all">
                  Tous les replays
               </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Videos Grid */}
      <section className="max-w-7xl w-full px-6 py-24">
         <div className="space-y-4 mb-16">
            <h2 className="text-4xl font-black text-slate-900 dark:text-white uppercase tracking-tight">Derniers échanges</h2>
            <div className="h-1.5 w-20 bg-accent-yellow rounded-full" />
         </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {videos.map((video) => (
            <article
              key={video.id}
              className="bg-white dark:bg-slate-900 rounded-[32px] overflow-hidden border border-slate-100 dark:border-slate-800 group hover:shadow-2xl transition-all duration-500 shadow-sm"
            >
              {/* Thumbnail */}
              <div className="relative aspect-video overflow-hidden bg-slate-200">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                  style={{ backgroundImage: `url("${video.thumbnail}")` }}
                />
                <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/60 transition-all duration-500 flex items-center justify-center">
                  <div className="size-20 rounded-full bg-accent-yellow text-slate-900 flex items-center justify-center opacity-0 group-hover:opacity-100 scale-50 group-hover:scale-100 transition-all duration-500 shadow-2xl shadow-accent-yellow/30">
                    <span className="material-symbols-outlined text-4xl ml-1">play_arrow</span>
                  </div>
                </div>
                <div className="absolute bottom-4 right-4 bg-slate-900/90 text-white text-[10px] font-black px-3 py-1.5 rounded-xl backdrop-blur-md uppercase tracking-widest">
                  {video.duration}
                </div>
              </div>
              {/* Info */}
              <div className="p-8 space-y-6">
                <h3 className="font-black text-xl text-slate-900 dark:text-white line-clamp-2 group-hover:text-primary transition-colors leading-tight uppercase tracking-tight">
                  {video.title}
                </h3>
                <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-slate-500 border-b border-slate-50 dark:border-slate-800 pb-6">
                  <span className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-accent-yellow text-lg">calendar_month</span>
                    {video.date}
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-accent-yellow text-lg">visibility</span>
                    {video.views} vues
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-3">
                      {video.speakers.map((speaker, i) => (
                        <div
                          key={speaker}
                          className="size-10 rounded-xl bg-slate-100 dark:bg-slate-800 border-4 border-white dark:border-slate-900 flex items-center justify-center text-[10px] font-black text-primary shadow-sm"
                          style={{ zIndex: video.speakers.length - i }}
                        >
                          {speaker.charAt(0)}
                        </div>
                      ))}
                    </div>
                    <div className="flex flex-col">
                       <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Invités</span>
                       <span className="text-xs font-black text-slate-700 dark:text-slate-300">
                        {video.speakers.join(', ')}
                      </span>
                    </div>
                  </div>
                  <a
                    href="#"
                    className="size-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center hover:bg-red-600 hover:text-white transition-all shadow-inner"
                  >
                    <span className="material-symbols-outlined text-xl">smart_display</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Community Topics Section */}
      <section className="max-w-7xl w-full px-6 pb-24">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="p-12 bg-white dark:bg-slate-900 rounded-[48px] border border-slate-100 dark:border-slate-800 shadow-sm space-y-8">
                    <h3 className="text-2xl font-black uppercase tracking-tight">Prochains Thèmes</h3>
                    <ul className="space-y-6">
                        {[
                            'Le télétravail pour les entreprises étrangères',
                            'Négocier son salaire de dev au Bénin',
                            'Seniority : qu\'est-ce que ça veut dire en 2024 ?',
                            'L\'impact de l\'IA sur le marché local'
                        ].map(topic => (
                            <li key={topic} className="flex items-start gap-4 text-slate-600 dark:text-slate-400 font-medium">
                                <span className="size-2 rounded-full bg-accent-yellow mt-2.5 shrink-0" />
                                <span className="text-lg">{topic}</span>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="p-12 bg-slate-900 rounded-[48px] flex flex-col justify-center items-center text-center space-y-8 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 size-64 bg-primary/20 rounded-full blur-3xl" />
                    <div className="size-20 rounded-3xl bg-white/10 flex items-center justify-center text-white relative z-10">
                        <span className="material-symbols-outlined text-4xl">groups</span>
                    </div>
                    <div className="space-y-4 relative z-10">
                        <h3 className="text-3xl font-black uppercase tracking-tight text-white">Rejoignez le Slack</h3>
                        <p className="text-slate-400 text-lg leading-relaxed">
                            Continuez la discussion au quotidien avec plus de 500 développeurs passionnés.
                        </p>
                    </div>
                    <a href="#" className="bg-primary text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:scale-105 transition-all shadow-xl shadow-primary/20 relative z-10">
                        Demander une invitation
                    </a>
                </div>
            </div>
        </section>
    </div>
  )
}
