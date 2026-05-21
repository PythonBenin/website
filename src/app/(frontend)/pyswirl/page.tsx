'use client'

import React from 'react'
import Link from 'next/link'

const videos = [
  {
    id: 'video-3',
    title: 'Analyse de données locales avec Pandas & Matplotlib',
    category: 'pyswirl',
    duration: '1h 05min',
    date: '14 Avr 2024',
    views: '2.1k',
    speakers: ['Alice M.'],
    thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBKytuf6LA0ShmKpjXILQwQTfMOIYx_Jno_B_p5LaM98ryTch1LjEzgfuq11BDoEzIru6QDJSLoyKnFeNPA_oqaoAD5RcE50CF9DScg0U5CrDP74T3sU9ETn7yQUAZFUufEy4PArus_0gOHHIGNclIkq6Xf5J9b0YQjj1ta6dS6KGEuN3p4Z2j29Eun1oVeXsCYuBx8UjfQINulCrAMVZjzq8Y6oZlkcunT_f7hV3rc5g7drR-a6qLB0vWwH3f5YeOr45sZuHZzLdQ',
  },
  {
    id: 'video-6',
    title: 'Scikit-Learn 101 : Prédire les prix de l\'immobilier à Cotonou',
    category: 'pyswirl',
    duration: '1h 45min',
    date: '10 Mars 2024',
    views: '1.8k',
    speakers: ['Alice M.', 'Dr. Koffi'],
    thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNJ6X2qWv-lPcRgX2nznwlY9qAJxqSVwlz5dLaTOZmFfQgUqT0ntb8KarB8Z7G-mLk6Tp9e9GVDKRYglhuQBbD1zCJeYd4nLwbbmIWMT4Rc4ZSu0TeE1GZxtOAIFic0n_DHvra-ayn6mK6V4Hkjeof_6jfS-ZeCAsd_68oyRlE16eFlCK87q2JWlCmVEDUDdULCuCq9Ca1FXU-Tm30J_Ae6_OCUJSfCmN-bCNplV_8BopXZe50CJYbYxa3lu13w-iGevbGbur02LQ',
  },
]

export default function PySwirlPage() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full bg-slate-900 py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-50">
            <div className="absolute top-0 right-0 size-96 bg-emerald-500/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-[10px] font-black uppercase tracking-widest w-fit border border-emerald-500/20">
              Data Science Lab
            </div>
            <h1 className="text-white text-5xl md:text-8xl font-black leading-tight tracking-tight uppercase">
              Py<span className="text-emerald-500 italic">Swirl</span> Datalabs
            </h1>
            <p className="text-slate-400 text-lg md:text-xl max-w-2xl leading-relaxed mt-6">
              Plongez dans l&apos;univers de la Data Science et de l&apos;IA. Des tutoriels pratiques sur la manipulation, l&apos;analyse et la modélisation de données.
            </p>
            <div className="flex flex-wrap gap-6 pt-4">
               <Link href="/ressources" className="flex items-center gap-3 bg-emerald-500 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:scale-105 transition-all shadow-xl shadow-emerald-500/20">
                  <span className="material-symbols-outlined">dataset</span>
                  Voir les Datasets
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
            <h2 className="text-4xl font-black text-slate-900 dark:text-white uppercase tracking-tight">Dernières leçons</h2>
            <div className="h-1.5 w-20 bg-emerald-500 rounded-full" />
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
                  <div className="size-20 rounded-full bg-emerald-500 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 scale-50 group-hover:scale-100 transition-all duration-500 shadow-2xl shadow-emerald-500/30">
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
                    <span className="material-symbols-outlined text-emerald-500 text-lg">calendar_month</span>
                    {video.date}
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-emerald-500 text-lg">visibility</span>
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
                       <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Data Lead</span>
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

      {/* Tools Section */}
      <section className="max-w-7xl w-full px-6 pb-24">
            <div className="bg-slate-900 rounded-[48px] p-12 md:p-20 relative overflow-hidden shadow-2xl">
                <div className="absolute bottom-0 right-0 size-96 bg-emerald-500/10 rounded-full blur-[100px] translate-y-1/2 translate-x-1/2" />
                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="space-y-8">
                        <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight leading-tight">La boîte à outils de la <span className="text-emerald-500">Data</span></h2>
                        <p className="text-slate-400 text-lg leading-relaxed">
                            Nous formons sur les standards de l&apos;industrie pour vous permettre d&apos;être opérationnel immédiatement.
                        </p>
                        <div className="grid grid-cols-2 gap-6">
                            {[
                                { name: 'Pandas', icon: 'table_rows' },
                                { name: 'NumPy', icon: 'grid_on' },
                                { name: 'Scikit-Learn', icon: 'psychology' },
                                { name: 'Matplotlib', icon: 'bar_chart' }
                            ].map(tool => (
                                <div key={tool.name} className="flex items-center gap-4 p-6 bg-white/5 rounded-2xl border border-white/10">
                                    <span className="material-symbols-outlined text-emerald-500 text-2xl">{tool.icon}</span>
                                    <span className="text-white font-black uppercase tracking-widest text-[10px]">{tool.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 font-mono text-sm text-emerald-400">
                        <p className="mb-4"># Let&apos;s predict some things</p>
                        <p className="text-white"><span className="text-emerald-500">import</span> pandas <span className="text-emerald-500">as</span> pd</p>
                        <p className="text-white"><span className="text-emerald-500">from</span> sklearn.model_selection <span className="text-emerald-500">import</span> train_test_split</p>
                        <p className="mt-4">df = pd.read_csv(<span className="text-orange-400">&quot;benin_real_estate.csv&quot;</span>)</p>
                        <p>X = df.drop(<span className="text-orange-400">&quot;price&quot;</span>, axis=<span className="text-emerald-500">1</span>)</p>
                        <p>y = df[<span className="text-orange-400">&quot;price&quot;</span>]</p>
                        <p className="mt-4 text-slate-500"># To be continued in our labs...</p>
                    </div>
                </div>
            </div>
        </section>
    </div>
  )
}
