'use client'

import React, { useState } from 'react'
import Link from 'next/link'

type TabType = 'gallery' | 'documentation' | 'opensource'

export default function RessourcesPage() {
  const [activeTab, setActiveTab] = useState<TabType>('gallery')

  const tabs: { id: TabType; label: string; icon: string }[] = [
    { id: 'gallery', label: 'Galerie Photos', icon: 'photo_library' },
    { id: 'documentation', label: 'Documentation', icon: 'description' },
    { id: 'opensource', label: 'Open Source', icon: 'code' },
  ]

  return (
    <div className="flex flex-col items-center">
      <div className="w-full max-w-7xl px-6 py-10">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 mb-8">
          <Link href="/" className="text-slate-500 dark:text-slate-400 text-sm font-medium hover:text-primary transition-colors">
            Accueil
          </Link>
          <span className="material-symbols-outlined text-slate-400 text-xs">chevron_right</span>
          <span className="text-slate-900 dark:text-slate-100 text-sm font-bold">
            Ressources &amp; Galerie
          </span>
        </div>

        {/* Page Title & Actions */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-12">
          <div className="flex flex-col gap-4 max-w-3xl">
            <h1 className="text-slate-900 dark:text-slate-100 text-4xl md:text-6xl font-black leading-tight tracking-tight">
              Ressources &amp; <span className="text-primary">Galerie</span>
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg md:text-xl leading-relaxed">
              Explorez l&apos;héritage de Python au Bénin. Des clichés communautaires à la
              documentation technique et aux contributions open source.
            </p>
          </div>
          <button className="flex items-center gap-2 px-6 py-4 rounded-2xl bg-accent-yellow text-slate-900 text-sm font-black uppercase tracking-widest hover:shadow-xl hover:-translate-y-1 transition-all">
            <span className="material-symbols-outlined text-xl">upload</span>
            <span>Soumettre</span>
          </button>
        </div>

        {/* Tabs Section */}
        <div className="border-b border-slate-200 dark:border-slate-800 mb-12 sticky top-0 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md z-20 -mx-6 px-6">
          <div className="flex gap-8 md:gap-12 overflow-x-auto no-scrollbar">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 pb-4 pt-4 border-b-4 transition-all whitespace-nowrap group ${
                  activeTab === tab.id
                    ? 'border-primary text-primary'
                    : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <span className={`material-symbols-outlined transition-transform ${activeTab === tab.id ? 'scale-110' : 'group-hover:scale-110'}`}>
                  {tab.icon}
                </span>
                <span className="text-xs md:text-sm font-black uppercase tracking-widest">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="min-h-[400px]">
          {/* Content: Event Gallery Section */}
          {activeTab === 'gallery' && (
            <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-slate-900 dark:text-slate-100 text-2xl md:text-3xl font-black flex items-center gap-3">
                    Photos récentes
                    <span className="bg-primary/10 text-primary text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider">Nouveau</span>
                  </h2>
                  <p className="text-slate-500 text-sm mt-1">Les derniers moments forts de la communauté</p>
                </div>
                <a className="text-primary font-black text-sm flex items-center gap-2 hover:underline group" href="#">
                  Tout voir
                  <span className="material-symbols-outlined text-base group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </a>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBKytuf6LA0ShmKpjXILQwQTfMOIYx_Jno_B_p5LaM98ryTch1LjEzgfuq11BDoEzIru6QDJSLoyKnFeNPA_oqaoAD5RcE50CF9DScg0U5CrDP74T3sU9ETn7yQUAZFUufEy4PArus_0gOHHIGNclIkq6Xf5J9b0YQjj1ta6dS6KGEuN3p4Z2j29Eun1oVeXsCYuBx8UjfQINulCrAMVZjzq8Y6oZlkcunT_f7hV3rc5g7drR-a6qLB0vWwH3f5YeOr45sZuHZzLdQ', label: 'Cotonou Dev Workshop 2024' },
                  { img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuARDLE0wppOPNzOzG6Drl3YypNsww2kx_CbphMfhqt0QZbsJdlHQZDC_oHezBFswVZU-o3PPk-cPqYoN1k8YxSHRdNxU6igp-qq_PKL9A7JqfjHLY7UzSAPL6LCh6iJ9ThMH6Edp8CSP8xKWdtUpzGWCefopReGOfVg_gnyahzPqo52QcKynUkcowwhxaQO0nnbJVLF7jxwAdhvcnPJbdRDZOExlGmN6h0nbedO_mvS2mi_Lqhpevh2o06WSmsr8n78fFGMhGytDV0', label: 'Meetup mensuel Python' },
                  { img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAuP4R8KQH2ZRCKHFbPmrZ7JhKh-GcZYWmxcRLK1VE42TWbhVBRvh2f4h_BOOKp_qI4MiYJD6_3Tret11QHABo13Kq8MmtPA53eqjpF9gu6aOv6vetQhQZj0UEGL-0EEtAltR-FORdgMqBD9gr4YCPK-JSWNSqxh3Aae_9u1pSySh9sfCHVrOsx-jrjTXlENuXX6WW2yAkjen3y6WImW-IQpuDHbKgqPEywYWF2NJC7sanvmLTQFMMqSa35r4xJp9yRAVsaI9Wrkj4', label: 'Sprint Hackathon' },
                  { img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNJ6X2qWv-lPcRgX2nznwlY9qAJxqSVwlz5dLaTOZmFfQgUqT0ntb8KarB8Z7G-mLk6Tp9e9GVDKRYglhuQBbD1zCJeYd4nLwbbmIWMT4Rc4ZSu0TeE1GZxtOAIFic0n_DHvra-ayn6mK6V4Hkjeof_6jfS-ZeCAsd_68oyRlE16eFlCK87q2JWlCmVEDUDdULCuCq9Ca1FXU-Tm30J_Ae6_OCUJSfCmN-bCNplV_8BopXZe50CJYbYxa3lu13w-iGevbGbur02LQ', label: 'PyCon Bénin Highlights' },
                ].map((item, i) => (
                  <div key={i} className="group relative overflow-hidden rounded-3xl bg-slate-100 aspect-[4/5] shadow-sm hover:shadow-xl transition-all cursor-pointer">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                      style={{ backgroundImage: `url('${item.img}')` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-60 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                      <p className="text-white text-lg font-black leading-tight transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">{item.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Content: Documentation Section */}
          {activeTab === 'documentation' && (
            <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="mb-10">
                <h2 className="text-slate-900 dark:text-slate-100 text-3xl font-black mb-2">Documentation Technique</h2>
                <p className="text-slate-500 text-sm">Apprenez avec des ressources créées par la communauté</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <DocCard
                  icon="picture_as_pdf"
                  iconBg="bg-red-50 dark:bg-red-900/20 text-red-600"
                  iconHover="group-hover:bg-red-600 group-hover:text-white"
                  title="Guide Python Débutant"
                  description="Un guide complet de 40 pages rédigé par nos leaders communautaires en français et anglais."
                  meta="PDF • 4.2 MB"
                  action="Télécharger"
                  actionIcon="download"
                />
                <DocCard
                  icon="play_circle"
                  iconBg="bg-primary/10 text-primary"
                  iconHover="group-hover:bg-primary group-hover:text-white"
                  title="Déploiement Django API"
                  description="Atelier vidéo complet sur le déploiement d'applications web Python avec des infrastructures cloud modernes."
                  meta="MP4 • 120 MB"
                  action="Regarder"
                  actionIcon="open_in_new"
                />
                <DocCard
                  icon="folder_zip"
                  iconBg="bg-accent-yellow/20 text-slate-800"
                  iconHover="group-hover:bg-accent-yellow group-hover:text-slate-900"
                  title="Collection de Datasets IA"
                  description="Datasets exemples pour le traitement du langage naturel sur les langues locales du Bénin."
                  meta="ZIP • 15.8 MB"
                  action="Télécharger"
                  actionIcon="download"
                />
              </div>
            </section>
          )}

          {/* Content: Open Source Projects Section */}
          {activeTab === 'opensource' && (
            <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="bg-slate-900 dark:bg-slate-950 rounded-[40px] p-8 md:p-16 overflow-hidden relative shadow-2xl">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-[100px]" />
                <div className="relative z-10">
                  <div className="mb-12">
                    <h2 className="text-white text-4xl md:text-5xl font-black mb-6">Building in Public</h2>
                    <p className="text-slate-400 text-lg md:text-xl mb-8 max-w-2xl leading-relaxed">
                      L&apos;Open Source est au cœur de notre ADN. Explorez nos projets communautaires sur GitHub et commencez à contribuer pour faire rayonner le Bénin.
                    </p>
                    <a href="https://github.com/python-benin" className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-white text-slate-900 font-black uppercase tracking-widest hover:bg-slate-50 transition-all shadow-xl">
                      <span className="material-symbols-outlined">terminal</span>
                      Notre GitHub
                    </a>
                  </div>
                  <div className="grid gap-6">
                    <OSSProject
                      icon="terminal"
                      name="Benin-Local-NLP-Tools"
                      desc="Un toolkit pour le traitement des langues Fon et Yoruba en Python."
                      stars={124}
                    />
                    <OSSProject
                      icon="map"
                      name="Open-Admin-Maps-BJ"
                      desc="Visualiseur basé sur Django pour les frontières administratives du Bénin."
                      stars={89}
                    />
                  </div>
                </div>
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  )
}

function DocCard({
  icon,
  iconBg,
  iconHover,
  title,
  description,
  meta,
  action,
  actionIcon,
}: {
  icon: string
  iconBg: string
  iconHover: string
  title: string
  description: string
  meta: string
  action: string
  actionIcon: string
}) {
  return (
    <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 hover:border-primary/30 hover:shadow-2xl transition-all group flex flex-col h-full">
      <div
        className={`size-14 rounded-2xl ${iconBg} flex items-center justify-center mb-6 ${iconHover} transition-all duration-300 shadow-sm`}
      >
        <span className="material-symbols-outlined text-3xl">{icon}</span>
      </div>
      <h3 className="text-slate-900 dark:text-slate-100 font-black text-xl mb-3">{title}</h3>
      <p className="text-slate-500 dark:text-slate-400 text-base mb-8 leading-relaxed flex-1">
        {description}
      </p>
      <div className="flex items-center justify-between pt-6 border-t border-slate-100 dark:border-slate-800">
        <span className="text-xs text-slate-400 font-bold uppercase tracking-widest">{meta}</span>
        <button className="text-primary flex items-center gap-2 font-black text-sm group/btn">
          {action} 
          <span className="material-symbols-outlined text-xl group-hover/btn:translate-x-1 transition-transform">{actionIcon}</span>
        </button>
      </div>
    </div>
  )
}

function OSSProject({
  icon,
  name,
  desc,
  stars,
}: {
  icon: string
  name: string
  desc: string
  stars: number
}) {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-primary/50 hover:bg-white/[0.08] transition-all group">
      <div className="flex items-center gap-5 mb-6 md:mb-0">
        <div className="size-14 rounded-2xl bg-slate-800 flex items-center justify-center text-accent-yellow shadow-inner group-hover:scale-110 transition-transform">
          <span className="material-symbols-outlined text-2xl">{icon}</span>
        </div>
        <div>
          <h4 className="text-white font-black text-lg">{name}</h4>
          <p className="text-slate-400 text-sm">{desc}</p>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-6">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/20 border border-primary/20">
          <span className="size-2 rounded-full bg-primary animate-pulse" />
          <span className="text-primary text-[10px] font-black uppercase tracking-widest">Python</span>
        </div>
        <div className="flex items-center gap-1.5 text-slate-400">
          <span className="material-symbols-outlined text-xl text-accent-yellow">star</span>
          <span className="text-sm font-bold">{stars}</span>
        </div>
        <a className="px-6 py-3 rounded-xl bg-white/10 text-white text-xs font-black uppercase tracking-widest hover:bg-primary transition-all shadow-sm" href="#">
          View Source
        </a>
      </div>
    </div>
  )
}
