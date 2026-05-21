'use client'

import React from 'react'
import Link from 'next/link'

const videos = [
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
    id: 'video-4',
    title: 'Défi Python #12 : Construire un Web Scraper en 30 minutes',
    category: 'code-challenges',
    duration: '47min',
    date: '07 Avr 2024',
    views: '1.5k',
    speakers: ['Jean-Eudes H.'],
    thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBxX_TG5GaQOaZAXD3X7uamPpb7-btXJUlxJZk-v4gbcOH7RXMCt0uAubbUeElDl1FRunEtpu4F8jfD6shD1Z6To_Fn9ks2pVIC8f93FXruvird3yfsIgZb6RK8-nIsMgU-U2JkRbkI4gcSPOPYeRDb2_DyV_MPiYv4Eso3ZrCyMXZ6r2EpJtjnVkuAu55CNeBEdGjxxpDvZNZE3_v1QuTAZOG137oV2hiW_rzoFLmC7vshB93g6o3Vx21PCn2ZoRGbmZdoawQSgd8',
  },
]

export default function CodeChallengesPage() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full bg-slate-900 py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-50">
            <div className="absolute top-0 right-0 size-96 bg-primary/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest w-fit border border-primary/20">
              Série Spéciale
            </div>
            <h1 className="text-white text-5xl md:text-8xl font-black leading-tight tracking-tight uppercase">
              Code <span className="text-primary italic">Challenges</span>
            </h1>
            <p className="text-slate-400 text-lg md:text-xl max-w-2xl leading-relaxed mt-6">
              Affûtez vos compétences en résolution de problèmes. Du live coding, des algorithmes et des défis Python pour tous les niveaux.
            </p>
            <div className="flex flex-wrap gap-6 pt-4">
               <a href="https://github.com/pythonbenin" className="flex items-center gap-3 bg-white text-slate-900 px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:scale-105 transition-all shadow-xl shadow-black/10">
                  <span className="material-symbols-outlined">terminal</span>
                  GitHub Repo
               </a>
               <Link href="/meetups" className="flex items-center gap-3 bg-white/10 text-white border border-white/20 px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-white/20 transition-all">
                  Toutes les séries
               </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Videos Grid */}
      <section className="max-w-7xl w-full px-6 py-24">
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
                  <div className="size-20 rounded-full bg-primary text-white flex items-center justify-center opacity-0 group-hover:opacity-100 scale-50 group-hover:scale-100 transition-all duration-500 shadow-2xl shadow-primary/30">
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
                    <span className="material-symbols-outlined text-primary text-lg">calendar_month</span>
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
                       <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Host</span>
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
    </div>
  )
}
