'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'

type ArticleData = {
  title: string
  subtitle: string
  category: string
  author: string
  authorRole: string
  date: string
  readTime: string
  image: string
  content: React.ReactNode
}

const ARTICLES_DATA: Record<string, ArticleData> = {
  'scalable-apis-fastapi-postgresql': {
    title: 'Building Scalable APIs with FastAPI',
    subtitle: 'Le guide complet pour orchestrer des systèmes backend haute performance.',
    category: 'Technique',
    author: 'Ariel Godonou',
    authorRole: 'Lead Backend',
    date: '24 Mai 2024',
    readTime: '8 min',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB1t1ikZ8wpyhE_U8CkHFa5MowUMhe8FZxGMdjjwnj4pOzrIE7kjhO0HvBP5FRKPBm5MtkhijM3z4u9wYlMw58ZZQ79xckoBJ-Fro4pQkwbezYwig7ZZYxHMCsi-6SioibH54KlDr_kLIaIBWId6WNfraCoz4Ub7QSLkapPu75eV_Wgx7JYJ5TSZz2xNBvJoyZA-CpRCqxpKRwOTbJkjcoLn84RC__AFU7td5ZIHKP8U6llTSiD8jEdGL7ix0PIjT_P6Wtw7mXm9pg',
    content: (
      <>
        <h2 id="introduction" className="sr-only">Introduction</h2>
        <p>
            L&apos;écosystème technologique au Bénin connaît une croissance sans précédent. Pour les développeurs locaux, le choix des outils est crucial pour répondre aux besoins de performance et de scalabilité des startups. <strong>FastAPI</strong> s&apos;est imposé comme le standard pour construire des APIs robustes.
        </p>
        
        <h2 id="why-fastapi">Pourquoi FastAPI ?</h2>
        <p>
            FastAPI n&apos;est pas seulement rapide à l&apos;exécution ; il est surtout rapide à développer. Grâce à l&apos;utilisation des <code>type hints</code> de Python, il offre une autocomplétion parfaite et une validation automatique des données via Pydantic.
        </p>

        <blockquote>
            &quot;La performance de Go avec la simplicité de Python. C&apos;est la promesse tenue par FastAPI dans l&apos;architecture moderne.&quot;
        </blockquote>

        <h2 id="architecture">Architecture recommandée</h2>
        <p>
            Pour un projet scalable au Bénin, nous recommandons une structure en couches qui sépare clairement les responsabilités :
        </p>
        
        <pre><code>{`# Structure type d'un projet pro
/app
  /api
    /v1
      /endpoints  # Les routes
  /core           # Config, Sécurité
  /crud           # Opérations DB
  /models         # Modèles SQL
  /schemas        # Modèles Pydantic`}</code></pre>

        <p>
            Cette organisation permet de maintenir le code sur le long terme et facilite l&apos;intégration de nouveaux développeurs dans l&apos;équipe.
        </p>

        <h2 id="database">Gestion de la base de données</h2>
        <p>
            PostgreSQL reste le choix de prédilection pour sa fiabilité. L&apos;utilisation d&apos;un ORM comme <strong>SQLAlchemy</strong> (avec l&apos;extension async) ou <strong>Tortoise ORM</strong> permet une manipulation fluide des données tout en profitant des avantages de l&apos;asynchrone.
        </p>

        <h2 id="conclusion">Conclusion</h2>
        <p>
            En conclusion, adopter FastAPI aujourd&apos;hui, c&apos;est préparer vos applications béninoises aux défis de demain. L&apos;asynchronisme natif vous permet de gérer des milliers de connexions simultanées sans sacrifier la lisibilité du code.
        </p>
      </>
    )
  },
  'analyzing-cotonou-traffic-pandas': {
    title: 'Analyzing Cotonou Traffic Patterns',
    subtitle: 'Comment les données et Python aident à comprendre la congestion urbaine.',
    category: 'Data Science',
    author: 'Maelis S.',
    authorRole: 'Data Scientist',
    date: '18 Mai 2024',
    readTime: '12 min',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDDKo63kNscx2S6YdRz-Q5VMFHnoP389Swzi0TuT4FmmOxOeJ3TBew_jpuutQ5rt-NHYh8yK9kXoT_heVG8p6gLkb-3Lzi4ZOfofVUpVmwPgT7XhB5_9y9v3AYK5e5nh7rFF0_0Fs5e353QDfx7EK-RR6BdRPfKOjTZLvB18-Ji-rbTJHCHKsdDfta7oW-eWbV3jA6RVwxlVwe8LH7o5AhmNTLMffm2--rcXRLvbG-Awtf2yFEdCGedlS7qSKV0L71xgjgqHWUicZM',
    content: (
      <>
        <h2 id="contexte" className="sr-only">Contexte</h2>
        <p>
            La ville de Cotonou fait face à des défis de mobilité croissants. En tant que carrefour commercial de l&apos;Afrique de l&apos;Ouest, comprendre les flux de trafic est essentiel pour le développement urbain.
        </p>
        
        <h2 id="pandas-data">L&apos;outil de choix : Pandas</h2>
        <p>
            Pour analyser des milliers d&apos;entrées de capteurs et de rapports de trafic, <strong>Pandas</strong> est indispensable. Il permet de nettoyer les données manquantes et de restructurer les séries temporelles pour identifier les pics de congestion.
        </p>

        <h2 id="visualisation">Visualisation avec Matplotlib</h2>
        <p>
            Une donnée brute ne raconte rien sans visualisation. Nous utilisons <code>Matplotlib</code> et <code>Seaborn</code> pour créer des heatmaps montrant les zones critiques de la ville (Carrefour Toyota, Étoile, etc.).
        </p>

        <pre><code>{`import pandas as pd
import seaborn as sns

df = pd.read_csv('cotonou_traffic.csv')
# Calcul de la moyenne horaire
hourly_avg = df.groupby('hour')['intensity'].mean()
sns.lineplot(data=hourly_avg)`}</code></pre>

        <h2 id="impact">Impact sur la décision publique</h2>
        <p>
            Ces analyses fournissent des preuves tangibles aux décideurs pour optimiser les cycles des feux tricolores et planifier de nouvelles infrastructures routières.
        </p>
      </>
    )
  },
  'from-zero-to-junior-marc-journey': {
    title: "Marc's Journey to Junior Developer",
    subtitle: "Un témoignage sur l'impact de la communauté Python Bénin.",
    category: 'Success Story',
    author: 'Marc T.',
    authorRole: 'Junior Developer',
    date: '10 Mai 2024',
    readTime: '6 min',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbUwIObmgDWAKZXeyNUh_pNn__ZOkJnVx7xTA_qi7_GJPkuHbcyebArtLe-cNvYsz7vESCUU8gLMewrcGDcUVyNaDe2AshDNuJvBd3BNnWPeT4NNeSj1ZCzCFx72yg6Ig1D_edgHZXZRGT52_uFnlo1izyo9zCl_6yri1GatGeveGDo9YA_16dmlR3XFOjSs3MIrFR7otpqbGk_MEXxfdoyuuqdpDiomt5lANvmhyhEJjFNkcS2bg1uj25k2nk6rrhSdWJh8HnuNA',
    content: (
      <>
        <h2 id="debut" className="sr-only">Le Début</h2>
        <p>
            Il y a un an, je ne savais pas ce qu&apos;était une variable. Aujourd&apos;hui, je travaille sur des applications de gestion pour des entreprises locales. Voici comment tout a commencé.
        </p>
        
        <h2 id="mentorat">Le pouvoir du mentorat</h2>
        <p>
            La rencontre avec la communauté <strong>Python Bénin</strong> a été le tournant. J&apos;ai trouvé des mentors patients qui m&apos;ont guidé à travers les bases du langage et m&apos;ont appris à résoudre des problèmes réels.
        </p>

        <blockquote>
            &quot;N&apos;ayez pas peur d&apos;échouer, ayez peur de ne pas essayer.&quot;
        </blockquote>

        <h2 id="projets">Apprendre par la pratique</h2>
        <p>
            J&apos;ai construit mon premier projet (un tracker de prix pour les marchés de Cotonou) en seulement deux mois. C&apos;est en faisant que j&apos;ai vraiment compris les concepts de programmation.
        </p>
      </>
    )
  },
  'python-3-12-whats-new': {
    title: "Python 3.12: What's New?",
    subtitle: "Exploration des dernières fonctionnalités pour les développeurs locaux.",
    category: 'Technique',
    author: 'Lucia D.',
    authorRole: 'Senior Developer',
    date: '05 Mai 2024',
    readTime: '4 min',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD_7kzd5JfDdSZItUk3qvqTJJxP512XDk8u_SZGgyFvXHS2pBiE_eIju_j3YloX39PdLHYnSe3I3N71tLg5iPmv5R8VoLCmCo6Ntj2zFYBl5F1q4LaSFFVdkJom99irKonqEGtpritAsdcR2iEmb5pXlyc457RbOGzcYjSfkUGwySbEzhRhhIgaPT2ZRHRcLDVN2CSVIr2hP3RLqwtZPpRjggPmeSBfp_fKDhM7-5uY2d6eE4YFU2Na26-3nWfLtMdgpVJ2cuim-VE',
    content: (
      <>
        <h2 id="intro" className="sr-only">Introduction</h2>
        <p>
            Python 3.12 est arrivé avec son lot d&apos;améliorations. Pour nous, développeurs au Bénin, ces changements signifient des applications plus rapides et plus faciles à maintenir.
        </p>
        
        <h2 id="performance">Améliorations de Performance</h2>
        <p>
            Le travail continu sur le &quot;Faster CPython&quot; porte ses fruits. On observe des gains de performance de 5 à 10% sur les tâches courantes de traitement de données.
        </p>

        <h2 id="typing">Nouveau système de Type</h2>
        <p>
            L&apos;introduction de la syntaxe de type générique simplifiée rend le code plus propre et réduit les erreurs lors du développement d&apos;APIs complexes.
        </p>

        <pre><code>{`# Nouvelle syntaxe de type
def process_data[T](data: list[T]) -> T:
    return data[0]`}</code></pre>
      </>
    )
  }
}

export default function ArticleDetailsPage() {
  const params = useParams()
  const slug = params.slug as string
  const [scrollProgress, setScrollProgress] = useState(0)
  const [toc, setToc] = useState<{ id: string; label: string }[]>([])
  const [activeId, setActiveId] = useState('')
  const contentRef = React.useRef<HTMLDivElement>(null)

  const article = ARTICLES_DATA[slug] || ARTICLES_DATA['scalable-apis-fastapi-postgresql']

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight
      const scroll = `${totalScroll / windowHeight}`
      setScrollProgress(parseFloat(scroll) * 100)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (contentRef.current) {
      const headings = Array.from(contentRef.current.querySelectorAll('h2'))
      const extractedToc = headings.map(h => ({
        id: h.id,
        label: h.innerText
      }))
      setToc(extractedToc)
    }

    const handleScrollSpy = () => {
      const headings = Array.from(document.querySelectorAll('h2[id]'))
      const scrollPosition = window.scrollY + 150

      for (const heading of headings) {
        const top = (heading as HTMLElement).offsetTop
        if (scrollPosition >= top) {
          setActiveId(heading.id)
        }
      }
    }

    window.addEventListener('scroll', handleScrollSpy)
    return () => window.removeEventListener('scroll', handleScrollSpy)
  }, [article])

  return (
    <article className="flex flex-col items-center bg-white dark:bg-slate-950">
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1.5 z-[60] pointer-events-none">
        <div 
          className="h-full bg-primary transition-all duration-150" 
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Floating Header (Breadcrumbs) */}
      <nav className="sticky top-[80px] w-full z-40 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800 hidden md:block">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
           <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-slate-400">
              <Link href="/" className="hover:text-primary">Accueil</Link>
              <span className="material-symbols-outlined text-xs">chevron_right</span>
              <Link href="/blog" className="hover:text-primary">Blog</Link>
              <span className="material-symbols-outlined text-xs">chevron_right</span>
              <span className="text-slate-900 dark:text-white truncate max-w-[200px]">{article.title}</span>
           </div>
           <div className="flex items-center gap-6">
              <button className="flex items-center gap-2 text-slate-500 hover:text-primary transition-colors">
                <span className="material-symbols-outlined text-xl">ios_share</span>
                <span className="text-[10px] font-black uppercase tracking-widest">Partager</span>
              </button>
           </div>
        </div>
      </nav>

      {/* Ultra Modern Hero */}
      <header className="w-full relative py-24 overflow-hidden border-b border-slate-100 dark:border-slate-900">
        <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/4 size-96 bg-primary/5 rounded-full blur-[120px]" />
            <div className="absolute bottom-0 right-1/4 size-96 bg-accent-yellow/5 rounded-full blur-[120px]" />
        </div>
        
        <div className="max-w-5xl mx-auto px-6 relative z-10 space-y-12 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-widest mx-auto">
                {article.category} • Article
            </div>
            
            <h1 className="text-5xl md:text-8xl font-black text-slate-900 dark:text-white leading-[0.95] tracking-tight uppercase">
              {article.title.split(' ').map((word, i) => (
                <span key={i}>
                  {i === article.title.split(' ').length - 1 ? <span className="text-primary italic">{word}</span> : word}{' '}
                </span>
              ))}
            </h1>

            <p className="text-xl md:text-2xl text-slate-500 dark:text-slate-400 font-medium max-w-3xl mx-auto leading-relaxed">
              {article.subtitle}
            </p>

            <div className="flex items-center justify-center gap-8 pt-8">
                <div className="flex items-center gap-4">
                    <div className="size-12 rounded-2xl bg-slate-900 flex items-center justify-center text-white font-black shadow-xl shadow-black/20">
                        {article.author.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="text-left">
                        <p className="text-slate-900 dark:text-white font-black uppercase tracking-widest text-xs">{article.author}</p>
                        <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest opacity-60">{article.authorRole}</p>
                    </div>
                </div>
                <div className="h-10 w-px bg-slate-200 dark:bg-slate-800" />
                <div className="text-left">
                    <p className="text-slate-900 dark:text-white font-black text-xs uppercase tracking-widest">{article.date}</p>
                    <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest opacity-60">{article.readTime} lecture</p>
                </div>
            </div>
        </div>
      </header>

      {/* Main Layout Grid */}
      <div className="max-w-7xl w-full px-6 py-20 grid grid-cols-1 lg:grid-cols-12 gap-16 relative">
        
        {/* Table of Contents - Left Sidebar (Sticky) */}
        <aside className="lg:col-span-3 hidden lg:block">
            <div className="sticky top-40 space-y-10">
                <div className="space-y-6">
                    <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Dans cet article</h3>
                    <nav className="flex flex-col gap-4">
                        {toc.map((item) => (
                            <a 
                                key={item.id} 
                                href={`#${item.id}`}
                                className={`group flex items-center gap-3 transition-all ${
                                  activeId === item.id ? 'text-primary' : 'text-slate-500 hover:text-primary'
                                }`}
                            >
                                <span className={`h-px transition-all ${
                                  activeId === item.id ? 'w-8 bg-primary' : 'w-4 bg-slate-200 group-hover:w-8 group-hover:bg-primary'
                                }`} />
                                <span className="text-xs font-black uppercase tracking-widest">{item.label}</span>
                            </a>
                        ))}
                    </nav>
                </div>
                
                <div className="p-8 bg-slate-900 rounded-[32px] text-white space-y-6 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 size-20 bg-primary/20 rounded-full blur-2xl" />
                    <h4 className="font-black uppercase tracking-widest text-xs">Rejoignez le Lab</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">Apprenez en direct avec nos experts lors des prochains meetups.</p>
                    <Link href="/meetups" className="block w-full py-3 bg-primary text-white text-center rounded-xl text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all">
                        Voir l&apos;agenda
                    </Link>
                </div>
            </div>
        </aside>

        {/* Article Body - Center Column */}
        <section className="lg:col-span-6 space-y-16">
            
            {/* Feature Image */}
            <div className="aspect-video rounded-[48px] overflow-hidden shadow-2xl relative group">
                <img 
                    src={article.image} 
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-[48px]" />
            </div>

            <div 
                ref={contentRef}
                className="prose prose-slate dark:prose-invert prose-lg max-w-none 
                prose-headings:font-black prose-headings:uppercase prose-headings:tracking-tight prose-headings:text-slate-900 dark:prose-headings:text-white
                prose-p:text-slate-600 dark:prose-p:text-slate-400 prose-p:leading-relaxed prose-p:text-xl
                prose-a:text-primary prose-a:no-underline hover:prose-a:underline
                prose-strong:text-slate-900 dark:prose-strong:text-white prose-strong:font-black
                prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:bg-slate-50 dark:prose-blockquote:bg-slate-900/50 prose-blockquote:p-8 prose-blockquote:rounded-3xl prose-blockquote:italic prose-blockquote:text-2xl prose-blockquote:font-medium
                prose-code:text-primary prose-code:bg-primary/5 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-lg prose-code:font-bold
                prose-pre:bg-slate-900 prose-pre:rounded-[32px] prose-pre:p-10 prose-pre:shadow-2xl prose-pre:border prose-pre:border-white/5
                ">
                {article.content}
            </div>

            {/* Author Card - Mobile Only */}
            <div className="lg:hidden p-8 bg-slate-50 dark:bg-slate-900 rounded-[32px] space-y-4">
                 <div className="flex items-center gap-4">
                    <div className="size-12 rounded-2xl bg-slate-900 flex items-center justify-center text-white font-black">{article.author.split(' ').map(n => n[0]).join('')}</div>
                    <div>
                        <p className="font-black uppercase tracking-widest text-sm">{article.author}</p>
                        <p className="text-xs text-slate-500">{article.authorRole}</p>
                    </div>
                 </div>
            </div>

            {/* Next / Previous */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-16 border-t border-slate-100 dark:border-slate-800">
                <Link href="#" className="p-8 bg-slate-50 dark:bg-slate-900 rounded-[32px] group hover:bg-primary transition-all">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:text-white/60 mb-2">Précédent</p>
                    <h4 className="text-lg font-black uppercase tracking-tight group-hover:text-white transition-colors">Python 3.12: What&apos;s New?</h4>
                </Link>
                <Link href="#" className="p-8 bg-slate-50 dark:bg-slate-900 rounded-[32px] group hover:bg-primary transition-all text-right">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:text-white/60 mb-2">Suivant</p>
                    <h4 className="text-lg font-black uppercase tracking-tight group-hover:text-white transition-colors">Analyzing Traffic with Pandas</h4>
                </Link>
            </div>
        </section>

        {/* Right Sidebar - Widgets (Sticky) */}
        <aside className="lg:col-span-3 hidden lg:block">
            <div className="sticky top-40 space-y-12">
                <div className="space-y-6">
                    <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Partager</h3>
                    <div className="flex flex-col gap-3">
                        {[
                            { name: 'Twitter', icon: 'tag', color: 'hover:bg-[#1DA1F2]' },
                            { name: 'LinkedIn', icon: 'groups', color: 'hover:bg-[#0A66C2]' },
                            { name: 'Copy Link', icon: 'link', color: 'hover:bg-primary' }
                        ].map((item) => (
                            <button key={item.name} className={`flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 text-slate-500 hover:text-white transition-all ${item.color} group`}>
                                <span className="material-symbols-outlined text-xl">{item.icon}</span>
                                <span className="text-[10px] font-black uppercase tracking-widest">{item.name}</span>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="bg-primary/5 rounded-[40px] p-8 border border-primary/10 space-y-6">
                    <h4 className="text-xl font-black uppercase tracking-tight text-primary">Inscrivez-vous</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">Ne manquez plus aucun article technique de la communauté.</p>
                    <input 
                        type="email" 
                        placeholder="votre@email.com"
                        className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-xs focus:ring-4 focus:ring-primary/10 outline-none transition-all"
                    />
                    <button className="w-full py-4 bg-primary text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-105 transition-all">
                        S&apos;abonner
                    </button>
                </div>
            </div>
        </aside>

      </div>

      {/* Footer Related Section */}
      <section className="w-full bg-slate-900 py-32 px-6 overflow-hidden relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent opacity-50" />
        <div className="max-w-7xl mx-auto relative z-10 space-y-16">
            <div className="text-center space-y-6">
                <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tight">Plus de <span className="text-primary italic">ressources</span></h2>
                <div className="h-1.5 w-24 bg-primary mx-auto rounded-full" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {[
                   { title: 'Python 3.12: Deep Dive', category: 'Technique', read: '5 min' },
                   { title: 'Data Science with Pandas', category: 'Data Science', read: '12 min' },
                   { title: 'Freelancing in Benin', category: 'Carrière', read: '8 min' }
                ].map((item, i) => (
                    <article key={i} className="bg-white/5 backdrop-blur-xl p-10 rounded-[48px] border border-white/10 hover:bg-white/10 transition-all group cursor-pointer">
                        <span className="text-[10px] font-black uppercase tracking-widest text-primary mb-4 block">{item.category}</span>
                        <h4 className="text-2xl font-black text-white group-hover:text-primary transition-colors leading-tight mb-8">{item.title}</h4>
                        <div className="flex items-center justify-between pt-8 border-t border-white/5">
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{item.read} read</span>
                            <span className="material-symbols-outlined text-white opacity-0 group-hover:opacity-100 transition-opacity translate-x-[-10px] group-hover:translate-x-0 transition-transform">arrow_forward</span>
                        </div>
                    </article>
                ))}
            </div>
        </div>
      </section>
    </article>
  )
}
