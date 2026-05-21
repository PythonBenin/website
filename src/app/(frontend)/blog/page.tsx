'use client'

import React, { useState } from 'react'
import Link from 'next/link'

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('Tous les sujets')
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false)

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setNewsletterSubmitted(true)
  }

  const articles = [
    {
      slug: 'scalable-apis-fastapi-postgresql',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB1t1ikZ8wpyhE_U8CkHFa5MowUMhe8FZxGMdjjwnj4pOzrIE7kjhO0HvBP5FRKPBm5MtkhijM3z4u9wYlMw58ZZQ79xckoBJ-Fro4pQkwbezYwig7ZZYxHMCsi-6SioibH54KlDr_kLIaIBWId6WNfraCoz4Ub7QSLkapPu75eV_Wgx7JYJ5TSZz2xNBvJoyZA-CpRCqxpKRwOTbJkjcoLn84RC__AFU7td5ZIHKP8U6llTSiD8jEdGL7ix0PIjT_P6Wtw7mXm9pg',
      category: 'Technique',
      readTime: '5 min de lecture',
      title: 'Building Scalable APIs with FastAPI and PostgreSQL',
      excerpt: "Apprenez les meilleures pratiques pour configurer des systèmes backend haute performance dans l'écosystème startup béninois.",
      author: 'Ariel G.',
    },
    {
      slug: 'analyzing-cotonou-traffic-pandas',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDDKo63kNscx2S6YdRz-Q5VMFHnoP389Swzi0TuT4FmmOxOeJ3TBew_jpuutQ5rt-NHYh8yK9kXoT_heVG8p6gLkb-3Lzi4ZOfofVUpVmwPgT7XhB5_9y9v3AYK5e5nh7rFF0_0Fs5e353QDfx7EK-RR6BdRPfKOjTZLvB18-Ji-rbTJHCHKsdDfta7oW-eWbV3jA6RVwxlVwe8LH7o5AhmNTLMffm2--rcXRLvbG-Awtf2yFEdCGedlS7qSKV0L71xgjgqHWUicZM',
      category: 'Data Science',
      readTime: '12 min de lecture',
      title: 'Analyzing Cotonou Traffic Patterns with Pandas',
      excerpt: "Comment les données ouvertes et Python aident les urbanistes à comprendre la congestion dans la capitale économique.",
      author: 'Maelis S.',
    },
    {
      slug: 'from-zero-to-junior-marc-journey',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbUwIObmgDWAKZXeyNUh_pNn__ZOkJnVx7xTA_qi7_GJPkuHbcyebArtLe-cNvYsz7vESCUU8gLMewrcGDcUVyNaDe2AshDNuJvBd3BNnWPeT4NNeSj1ZCzCFx72yg6Ig1D_edgHZXZRGT52_uFnlo1izyo9zCl_6yri1GatGeveGDo9YA_16dmlR3XFOjSs3MIrFR7otpqbGk_MEXxfdoyuuqdpDiomt5lANvmhyhEJjFNkcS2bg1uj25k2nk6rrhSdWJh8HnuNA',
      category: 'Success Story',
      readTime: '6 min de lecture',
      title: "From Zero to Junior Developer: Marc's Journey",
      excerpt: "Un témoignage direct sur la façon dont le programme de mentorat local a changé une vie à Parakou.",
      author: 'Marc T.',
    },
    {
      slug: 'python-3-12-whats-new',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD_7kzd5JfDdSZItUk3qvqTJJxP512XDk8u_SZGgyFvXHS2pBiE_eIju_j3YloX39PdLHYnSe3I3N71tLg5iPmv5R8VoLCmCo6Ntj2zFYBl5F1q4LaSFFVdkJom99irKonqEGtpritAsdcR2iEmb5pXlyc457RbOGzcYjSfkUGwySbEzhRhhIgaPT2ZRHRcLDVN2CSVIr2hP3RLqwtZPpRjggPmeSBfp_fKDhM7-5uY2d6eE4YFU2Na26-3nWfLtMdgpVJ2cuim-VE',
      category: 'Technique',
      readTime: '4 min de lecture',
      title: "Python 3.12: What's New for Local Devs?",
      excerpt: 'Exploration des dernières fonctionnalités et améliorations de performance de la nouvelle version de Python.',
      author: 'Lucia D.',
    },
  ]

  const filteredArticles = activeCategory === 'Tous les sujets' 
    ? articles 
    : articles.filter(a => a.category === activeCategory)

  return (
    <div className="flex flex-col items-center">
      <div className="max-w-7xl w-full px-6 py-12 gap-16 flex flex-col">
        {/* Featured Article */}
        <section>
          <Link href={`/blog/${articles[0].slug}`} className="block">
            <div className="relative rounded-[40px] overflow-hidden min-h-[500px] flex items-end group shadow-2xl transition-all hover:shadow-primary/20">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDPDQqLRZ0aiOXD1VGinUyg7rwYoaFavA8x5NS066PW_ev3ohDKgDwlgVp9QfOrvbYLSDBY7pvNf_NuhKC_BqmcJHXJXQYm94-oJbG40pV06Gst7ExCw_w_T1h0O60wyx81wHIJRrmeMtRAf8RJ-4l3StS8861mo0nIS7jSdBSJMuvkyrL3OjGOnyMv--hKIOGdnTtLXmixWnFs1lidkFR-ibSnuj51Wq--s64mSssr700LQimy3iX4vcsxEnYyq39iRxGehlABGkY")',
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
              <div className="relative p-8 md:p-16 w-full max-w-4xl space-y-6">
                <div className="inline-flex px-3 py-1 bg-primary text-white text-[10px] font-black tracking-widest uppercase rounded-full">
                  Article Vedette
                </div>
                <h1 className="text-white text-4xl md:text-6xl font-black leading-tight tracking-tight group-hover:text-primary transition-colors">
                  Empowering the next generation of Beninese <span className="text-primary italic">Pythonistas</span>
                </h1>
                <p className="text-slate-200 text-lg md:text-xl font-medium max-w-2xl leading-relaxed">
                  Découvrez comment notre communauté locale comble le fossé entre l&apos;éducation et
                  l&apos;industrie grâce au codage collaboratif.
                </p>
                <div className="flex items-center gap-4 pt-4">
                  <div className="size-12 rounded-2xl border-2 border-white/20 bg-slate-800 flex items-center justify-center font-black text-white">
                    SG
                  </div>
                  <div className="text-white">
                    <p className="text-sm font-black uppercase tracking-widest">Samson Godonou</p>
                    <p className="text-xs font-bold opacity-60">24 Mai, 2024 • 8 min de lecture</p>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        </section>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Categories Sidebar */}
          <aside className="w-full lg:w-72 shrink-0 space-y-12">
            <div className="bg-white dark:bg-slate-900 p-8 rounded-[40px] border border-slate-100 dark:border-slate-800 shadow-sm">
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-6">
                Catégories
              </h3>
              <div className="flex flex-wrap lg:flex-col gap-2">
                {[
                  { name: 'Tous les sujets', count: 124 },
                  { name: 'Technique', count: 45 },
                  { name: 'Success Story', count: 12 },
                  { name: 'Web Development', count: 28 },
                  { name: 'Data Science', count: 19 },
                ].map((cat) => (
                  <button
                    key={cat.name}
                    onClick={() => setActiveCategory(cat.name)}
                    className={`flex items-center justify-between px-6 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all ${
                      activeCategory === cat.name
                        ? 'bg-primary text-white shadow-xl shadow-primary/20'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-400'
                    }`}
                  >
                    {cat.name} <span className="opacity-50">{cat.count}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Newsletter Mini */}
            <div className="p-8 bg-slate-900 rounded-[40px] relative overflow-hidden shadow-xl text-white">
              <div className="absolute top-0 right-0 size-24 bg-primary/20 rounded-full blur-2xl" />
              <div className="relative z-10 space-y-6">
                <div className="size-12 rounded-2xl bg-primary flex items-center justify-center shadow-lg shadow-primary/30">
                  <span className="material-symbols-outlined text-white">mail</span>
                </div>
                <h3 className="font-black text-xl">Newsletter</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Recevez les dernières nouvelles Python du Bénin directement dans votre boîte mail.
                </p>
                {newsletterSubmitted ? (
                   <p className="text-primary font-black text-xs uppercase tracking-widest animate-pulse">Merci pour votre abonnement !</p>
                ) : (
                  <form onSubmit={handleNewsletterSubmit} className="space-y-3">
                    <input
                      className="w-full bg-white/5 border border-white/10 rounded-2xl text-xs focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none px-5 py-4 transition-all text-white placeholder:text-slate-500"
                      placeholder="votre@email.com"
                      required
                      type="email"
                    />
                    <button className="w-full bg-primary text-white py-4 rounded-2xl text-xs font-black uppercase tracking-widest hover:scale-105 transition-all">
                      S&apos;abonner
                    </button>
                  </form>
                )}
              </div>
            </div>
          </aside>

          {/* Articles Grid */}
          <div className="flex-1 space-y-12">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-black text-slate-900 dark:text-white">Derniers Articles</h2>
              <div className="flex items-center gap-4 text-xs font-black uppercase tracking-widest text-slate-500">
                Trier par: <span className="text-primary cursor-pointer hover:underline">Récents</span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredArticles.length > 0 ? (
                filteredArticles.map((article, i) => (
                  <ArticleCard key={i} {...article} />
                ))
              ) : (
                <div className="col-span-full py-20 text-center bg-slate-50 dark:bg-slate-900/50 rounded-[40px] border-2 border-dashed border-slate-100 dark:border-slate-800">
                   <p className="text-slate-500 font-bold">Aucun article dans cette catégorie pour le moment.</p>
                </div>
              )}
            </div>

            {/* Pagination */}
            <div className="pt-12 flex items-center justify-center gap-3">
              <button className="size-12 flex items-center justify-center rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-slate-400 hover:text-primary transition-all shadow-sm">
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              {[1, 2, 3].map((p) => (
                <button
                  key={p}
                  className={`size-12 flex items-center justify-center rounded-2xl text-xs font-black transition-all ${
                    p === 1
                      ? 'bg-primary text-white shadow-xl shadow-primary/20'
                      : 'bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-slate-500 hover:bg-slate-50'
                  }`}
                >
                  {p}
                </button>
              ))}
              <span className="px-2 text-slate-400 font-black">...</span>
              <button className="size-12 flex items-center justify-center rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-slate-400 hover:text-primary transition-all shadow-sm">
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ArticleCard({
  slug,
  image,
  category,
  readTime,
  title,
  excerpt,
  author,
}: {
  slug: string
  image: string
  category: string
  readTime: string
  title: string
  excerpt: string
  author: string
}) {
  return (
    <Link href={`/blog/${slug}`} className="block h-full">
        <article className="h-full bg-white dark:bg-slate-900 rounded-[32px] overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all group flex flex-col">
        <div className="h-64 overflow-hidden relative">
            <img
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            alt={title}
            src={image}
            />
            <div className="absolute top-6 left-6">
            <span className="px-3 py-1 bg-white/90 backdrop-blur-md text-slate-900 text-[10px] font-black tracking-widest uppercase rounded-lg shadow-sm">
                {category}
            </span>
            </div>
        </div>
        <div className="p-8 space-y-4 flex-1 flex flex-col">
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-primary">
            <span className="material-symbols-outlined text-sm">schedule</span>
            {readTime}
            </div>
            <h3 className="text-2xl font-black text-slate-900 dark:text-white leading-tight group-hover:text-primary transition-colors">
            {title}
            </h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed line-clamp-2">{excerpt}</p>
            <div className="mt-auto flex items-center justify-between pt-6 border-t border-slate-50 dark:border-slate-800">
            <div className="flex items-center gap-3">
                <div className="size-8 rounded-xl bg-primary/10 flex items-center justify-center text-[10px] font-black text-primary">
                {author.split(' ')[0][0]}{author.split(' ')[1] ? author.split(' ')[1][0] : ''}
                </div>
                <span className="text-xs font-black uppercase tracking-widest text-slate-600 dark:text-slate-400">{author}</span>
            </div>
            <div className="text-primary text-[10px] font-black uppercase tracking-widest flex items-center gap-2 group/btn">
                Lire plus
                <span className="material-symbols-outlined text-sm transition-transform group-hover/btn:translate-x-1">
                arrow_forward
                </span>
            </div>
            </div>
        </div>
        </article>
    </Link>
  )
}


