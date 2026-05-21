'use client'

import React, { useState } from 'react'
import Link from 'next/link'

type Series = 'code-challenges' | 'discutons' | 'pyswirl'
type Category = 'all' | Series

const categories: { key: Series; label: string; icon: string; color: string; description: string }[] = [
  {
    key: 'code-challenges',
    label: 'Code Challenges',
    icon: 'terminal',
    color: 'bg-primary text-white',
    description: 'Sessions de résolution de problèmes algorithmiques et de défis de code en live.',
  },
  {
    key: 'discutons',
    label: 'Discutons entre Dev',
    icon: 'forum',
    color: 'bg-accent-yellow text-slate-900',
    description: 'Tables rondes et échanges entre développeurs sur l\'écosystème tech et les carrières.',
  },
  {
    key: 'pyswirl',
    label: 'PySwirl Datalabs',
    icon: 'analytics',
    color: 'bg-emerald-500 text-white',
    description: 'Ateliers pratiques en Data Science, Machine Learning et analyse de données.',
  },
]

const videos: {
  id: string
  title: string
  category: Series
  duration: string
  date: string
  views: string
  speakers: string[]
  thumbnail: string
}[] = [
  {
    id: 'video-1',
    title: 'Résoudre des problèmes LeetCode en Python — Live Coding',
    category: 'code-challenges',
    duration: '1h 24min',
    date: '28 Avr 2024',
    views: '1.2k',
    speakers: ['Marc S.', 'Jean-Eudes H.'],
    thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDyrfzMvMzFT_b_39DzSVdba6O6HhfVDnL6qLDSgrJ6rwUbXGXpaBAEtaROFNRDa2iIS3Ir9NEbFtOGDXUcFY5gQCjqlUjuwVx_dCdFlqBFJSqiiW7jkIeYsVayzh1-dBbDbAiWkSUObvdE3d3vjx7oA1-lEI9TNCMiecDXvd5ocmSFLqtgZa93BhblUVGZ5nsbNiUyoyvq6Qd-8r9DYZ37WzHDNAioWzddm980OmwJ8l1qcHnOrlV5lJPSpUJ9dTfI_hWJobJQqw8',
  },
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
    id: 'video-3',
    title: 'Analyse de données du trafic de Cotonou avec Pandas & Plotly',
    category: 'pyswirl',
    duration: '1h 42min',
    date: '14 Avr 2024',
    views: '2.1k',
    speakers: ['Maelis S.'],
    thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAs7nKaCE3jbi47wn5wnBC03JamjwsGs8As3rlKaAH73y6R20wyh6wsetuF56XOchFzMJqDEqfg8D269E0OyzgabAlZLmJRknLyqVRaAbYl0yUIxRoDGjYjB_t1jlQ4ChszqczUtlZr4wBTTMhe4fWkVkZdk4Ei-1K6ltD_Zy06SG7EmQTLU1b-UxcrqI7F7AYFaZsgAPKmtcRCk2tWilbneZyC8WvYsefFFGCP0lyZZgiVGIOXfOIKV9FXzcI12qc1lcMsQy1qHTg',
  },
  {
    id: 'video-4',
    title: 'Défi Python #12 : Construire un Web Scraper en 30 minutes',
    category: 'code-challenges',
    duration: '47min',
    date: '07 Avr 2024',
    views: '1.5k',
    speakers: ['Jean-Eudes H.'],
    thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBxX_TG5GaQOaZAXD3X7uamPpb7-btXJUlxJZk-v4gbcOH7RXMCt0uAubbUeElDl1FRunEtpu4F8jfD6shD1Z6To_Fn9ks2pVIC8f93FXruvird3yfsIgZb6RK8-nIsMgU-U2JkRbkI4gcSPOPYeRDb2_DyV_MPiYv4Eso3ZrCyMXZ6r2EpJtjnVkuAu55CNeBEdGjxxpDvZNZE3_v1QuTAZOG137oV2hiW_rzoFLmC7vshB93g6o3Vx21PCn2ZoRGbmZdoawQSgd8',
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
  {
    id: 'video-6',
    title: 'Introduction au NLP avec spaCy pour les langues Fon & Yoruba',
    category: 'pyswirl',
    duration: '2h 05min',
    date: '24 Mars 2024',
    views: '1.8k',
    speakers: ['Maelis S.', 'Grace A.'],
    thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCVSNboC2niPZSaoeyy3_1I2UeZBRc-LlBRUN3L-OqETG1eKZ7cvQUd4aLSJmqMMJCLncyrB_TgTCCWFJkGFRKYR96nEpAj12WBOH7A1-P7Y8kFa35ewTbyskWykqiYJTHDJRAb2CwXvwJ1fLE_wG9tayebPZflVI86PETAtHTszMiSf60BXzAdk9Ltga_0x3UoYAdq6YHgOrKdVVitk9vdYCBpquLdQBc3kja0EYdNax_wafIOEOCVVqcqBpNjVoAFSdGxtf5aV0A',
  },
]

function getCategoryMeta(key: Category) {
  if (key === 'all') return null
  return categories.find((c) => c.key === key)
}

export default function MeetupsPage() {
  const [activeCategory, setActiveCategory] = useState<Category>('all')

  const filtered =
    activeCategory === 'all' ? videos : videos.filter((v) => v.category === activeCategory)

  return (
    <div className="flex flex-col items-center">
      {/* Hero */}
      <section className="w-full bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-accent-yellow/10 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 flex flex-col lg:flex-row gap-16 items-center">
          <div className="flex-1 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 text-white text-[10px] font-black uppercase tracking-widest">
              <span className="material-symbols-outlined text-sm text-red-400">
                play_circle
              </span>
              Replays disponibles
            </div>
            <h1 className="text-white text-5xl md:text-7xl font-black leading-tight tracking-tight">
              Nos <span className="text-primary italic">Meetups</span> en{' '}
              <span className="text-accent-yellow">Replay</span>
            </h1>
            <p className="text-slate-400 text-lg md:text-xl max-w-xl leading-relaxed">
              Retrouvez toutes nos sessions communautaires enregistrées et rediffusées sur YouTube.
              Apprenez à votre rythme, où que vous soyez.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-6">
              <a
                href="https://youtube.com/@PythonBenin"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-red-600 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-red-700 transition-all shadow-xl shadow-red-600/30"
              >
                <span className="material-symbols-outlined">smart_display</span>
                S&apos;abonner sur YouTube
              </a>
              <Link
                href="/evenements"
                className="flex items-center gap-3 bg-white/10 text-white border border-white/20 px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-white/20 transition-all"
              >
                <span className="material-symbols-outlined">calendar_month</span>
                Prochain meetup
              </Link>
            </div>
          </div>
          {/* Stats mini cards */}
          <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
            {[
               { val: '52+', label: 'Épisodes', color: 'text-white' },
               { val: '15k+', label: 'Vues', color: 'text-accent-yellow' },
               { val: '3', label: 'Séries', color: 'text-primary' },
               { val: '2x', label: 'Mensuel', color: 'text-emerald-400' }
            ].map(stat => (
              <div key={stat.label} className="bg-white/5 backdrop-blur-md border border-white/10 rounded-[32px] p-8 text-center shadow-inner">
                <p className={`text-4xl font-black ${stat.color}`}>{stat.val}</p>
                <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mt-2">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Series Cards */}
      <section className="max-w-7xl w-full px-6 -mt-12 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.key
            const count = videos.filter((v) => v.category === cat.key).length
            
            const activeStyles = {
              'code-challenges': 'bg-primary text-white border-primary shadow-primary/20',
              'discutons': 'bg-accent-yellow text-slate-900 border-accent-yellow shadow-accent-yellow/20',
              'pyswirl': 'bg-emerald-500 text-white border-emerald-500 shadow-emerald-500/20'
            }[cat.key]

            return (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(isActive ? 'all' : cat.key)}
                className={`group text-left p-10 rounded-[40px] border-4 transition-all duration-500 relative overflow-hidden cursor-pointer active:scale-95 ${
                  isActive
                    ? `${activeStyles} shadow-2xl -translate-y-2`
                    : 'border-white dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:border-primary/50 hover:shadow-2xl hover:-translate-y-2'
                }`}
              >
                <div className="flex flex-col gap-6 relative z-10">
                  <div
                    className={`size-16 rounded-2xl flex items-center justify-center transition-all duration-700 ${
                      isActive 
                        ? 'bg-white/20 text-current scale-110' 
                        : `${cat.color} group-hover:scale-110 shadow-lg`
                    }`}
                  >
                    <span className="material-symbols-outlined text-3xl">{cat.icon}</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className={`font-black text-xl uppercase tracking-wider ${isActive ? 'text-current' : 'text-slate-900 dark:text-white'}`}>
                        {cat.label}
                      </h3>
                      <span className={`shrink-0 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${
                        isActive 
                          ? 'bg-white/20 text-current' 
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                      }`}>
                        {count} vidéos
                      </span>
                    </div>
                    <p className={`text-sm leading-relaxed ${isActive ? 'text-current opacity-80' : 'text-slate-500'}`}>
                      {cat.description}
                    </p>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </section>

      {/* Videos Grid */}
      <section className="max-w-7xl w-full px-6 py-24">
        <div className="flex items-end justify-between mb-16">
          <div className="space-y-4">
             <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest w-fit">
              Vidéothèque
            </div>
            <h2 className="text-4xl font-black text-slate-900 dark:text-white uppercase tracking-tight">
              {activeCategory === 'all'
                ? 'Toutes les sessions'
                : getCategoryMeta(activeCategory)?.label}
            </h2>
            <div className="h-1 w-20 bg-primary rounded-full" />
          </div>
          {activeCategory !== 'all' && (
            <button
              onClick={() => setActiveCategory('all')}
              className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-600 dark:text-slate-400 hover:bg-primary hover:text-white transition-all shadow-sm"
            >
              <span className="material-symbols-outlined text-lg">close</span>
              Effacer le filtre
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filtered.map((video) => {
            const catMeta = getCategoryMeta(video.category)
            return (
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
                    <div className="size-20 rounded-full bg-primary text-white flex items-center justify-center opacity-0 group-hover:opacity-100 scale-50 group-hover:scale-100 transition-all duration-500 shadow-2xl shadow-primary/30">
                      <span className="material-symbols-outlined text-4xl ml-1">
                        play_arrow
                      </span>
                    </div>
                  </div>
                  {/* Duration badge */}
                  <div className="absolute bottom-4 right-4 bg-slate-900/90 text-white text-[10px] font-black px-3 py-1.5 rounded-xl backdrop-blur-md uppercase tracking-widest">
                    {video.duration}
                  </div>
                  {/* Category badge */}
                  <div
                    className={`absolute top-4 left-4 ${catMeta?.color} text-[10px] font-black px-4 py-1.5 rounded-xl uppercase tracking-widest shadow-lg`}
                  >
                    {catMeta?.label}
                  </div>
                </div>
                {/* Info */}
                <div className="p-8 space-y-6">
                  <h3 className="font-black text-xl text-slate-900 dark:text-white line-clamp-2 group-hover:text-primary transition-colors leading-tight uppercase tracking-tight">
                    {video.title}
                  </h3>
                  <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-slate-500 border-b border-slate-50 dark:border-slate-800 pb-6">
                    <span className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary text-lg">
                        calendar_month
                      </span>
                      {video.date}
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary text-lg">visibility</span>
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
                         <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Speakers</span>
                         <span className="text-xs font-black text-slate-700 dark:text-slate-300">
                          {video.speakers.join(', ')}
                        </span>
                      </div>
                    </div>
                    <a
                      href="#"
                      className="size-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center hover:bg-red-600 hover:text-white transition-all shadow-inner"
                      aria-label="Voir sur YouTube"
                    >
                      <span className="material-symbols-outlined text-xl">smart_display</span>
                    </a>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="w-full max-w-7xl px-6 mb-24">
        <div className="bg-slate-900 rounded-[48px] p-12 md:p-24 text-center space-y-10 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 size-96 bg-primary/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
          <div className="inline-flex items-center justify-center size-20 rounded-[28px] bg-red-600 text-white shadow-xl shadow-red-600/30 relative z-10">
            <span className="material-symbols-outlined text-4xl animate-pulse">notifications_active</span>
          </div>
          <div className="space-y-6 relative z-10">
            <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
              Ne manquez aucune session !
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
              Abonnez-vous à notre chaîne YouTube et activez les notifications pour être averti dès
              qu&apos;un nouveau meetup est diffusé en live ou en replay.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4 relative z-10">
            <a
              href="https://youtube.com/@PythonBenin"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-3 bg-red-600 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-red-700 transition-all shadow-2xl shadow-red-600/30"
            >
              <span className="material-symbols-outlined">smart_display</span>
              S&apos;abonner sur YouTube
            </a>
            <Link
              href="/contact"
              className="w-full sm:w-auto flex items-center justify-center gap-3 bg-white/10 text-white border border-white/20 px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-white/20 transition-all"
            >
              <span className="material-symbols-outlined">mic</span>
              Proposer un sujet
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
