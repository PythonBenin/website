'use client'

import React, { useState } from 'react'
import Link from 'next/link'

const faqCategories = [
  {
    icon: 'person_add',
    title: 'Adhésion',
    desc: 'Devenir membre, avantages et cotisations annuelles.',
    iconColor: 'text-primary',
    iconBg: 'bg-primary/10',
  },
  {
    icon: 'calendar_month',
    title: 'Événements',
    desc: 'PyCon Benin, Meetups mensuels et ateliers techniques.',
    iconColor: 'text-accent-yellow',
    iconBg: 'bg-accent-yellow/10',
  },
  {
    icon: 'menu_book',
    title: 'Ressources',
    desc: 'Tutoriels, documentation et enregistrements vidéo.',
    iconColor: 'text-primary',
    iconBg: 'bg-primary/10',
  },
  {
    icon: 'code',
    title: 'Open Source',
    desc: 'Contribution, GitHub et projets de la communauté.',
    iconColor: 'text-accent-yellow',
    iconBg: 'bg-accent-yellow/10',
  },
]

const faqItems = [
  {
    question: 'Comment devenir membre de Python Benin ?',
    answer:
      'Pour devenir membre, il vous suffit de cliquer sur le bouton "Rejoindre" en haut de la page et de remplir le formulaire d\'inscription. L\'adhésion est ouverte à tous les passionnés de Python, quel que soit leur niveau.',
  },
  {
    question: 'Quand a lieu la prochaine PyCon Benin ?',
    answer:
      'La PyCon Benin est notre événement annuel phare. La prochaine édition est prévue pour le dernier trimestre de l\'année. Surveillez la section "Événements" pour les dates exactes et l\'appel à conférenciers.',
  },
  {
    question: 'Comment contribuer aux projets open source de la communauté ?',
    answer:
      'Nous avons plusieurs projets sur notre organisation GitHub. Vous pouvez commencer par consulter les issues marquées "good first issue" ou rejoindre notre canal Slack dédié au développement pour discuter avec les mainteneurs.',
  },
  {
    question: "Y a-t-il des frais d'adhésion ?",
    answer:
      'L\'adhésion de base à la communauté est gratuite. Cependant, nous proposons une adhésion "Premium" annuelle qui permet de soutenir l\'association et donne droit à des réductions sur les billets d\'événements et du merchandising exclusif.',
  },
  {
    question: 'Puis-je proposer un atelier ou une présentation ?',
    answer:
      'Absolument ! Nous encourageons le partage de connaissances. Vous pouvez soumettre votre proposition via le formulaire de contact ou lors des appels à présentations pour nos meetups mensuels.',
  },
]

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const [search, setSearch] = useState('')

  const filteredFaq = faqItems.filter(item => 
    item.question.toLowerCase().includes(search.toLowerCase()) || 
    item.answer.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full bg-slate-900 py-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 size-96 bg-primary/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
        <div className="max-w-4xl mx-auto text-center space-y-12 relative z-10">
          <div className="space-y-6">
             <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-[10px] font-black uppercase tracking-widest w-fit border border-white/10">
              Support & Aide
            </div>
            <h1 className="text-white text-5xl md:text-7xl font-black tracking-tight leading-tight">
              Comment pouvons-nous{' '}
              <span className="text-primary italic">vous aider ?</span>
            </h1>
            <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Trouvez des réponses aux questions courantes sur la communauté Python Benin, nos
              événements et comment contribuer.
            </p>
          </div>
          <div className="relative max-w-2xl mx-auto group">
            <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary transition-colors">
              <span className="material-symbols-outlined text-2xl">search</span>
            </div>
            <input
              className="w-full pl-16 pr-40 py-6 bg-white dark:bg-slate-800 rounded-[32px] border-none outline-none text-slate-900 dark:text-white text-lg shadow-2xl focus:ring-4 focus:ring-primary/20 transition-all placeholder:text-slate-400"
              placeholder="Rechercher une réponse..."
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button className="absolute right-3 inset-y-3 bg-primary text-white px-10 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
              Chercher
            </button>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="max-w-7xl w-full px-6 py-24">
        <div className="flex flex-col gap-12">
          <div className="space-y-4">
            <h2 className="text-3xl font-black text-slate-900 dark:text-white">
              Parcourir par catégorie
            </h2>
            <div className="h-1 w-20 bg-primary rounded-full" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {faqCategories.map((cat) => (
              <div
                key={cat.title}
                className="group flex flex-col p-10 bg-white dark:bg-slate-900 rounded-[40px] border border-slate-100 dark:border-slate-800 hover:border-primary/50 hover:shadow-2xl transition-all cursor-pointer"
              >
                <div
                  className={`size-16 ${cat.iconBg} rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-500 ${cat.iconColor} shadow-inner`}
                >
                  <span className="material-symbols-outlined text-3xl">{cat.icon}</span>
                </div>
                <h3 className="text-xl font-black mb-3 text-slate-900 dark:text-white">{cat.title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{cat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed FAQ Accordion */}
      <section className="max-w-4xl w-full px-6 py-12 mb-24">
        <div className="bg-white dark:bg-slate-900 p-8 md:p-16 rounded-[48px] border border-slate-100 dark:border-slate-800 shadow-sm space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white">
              Questions fréquentes
            </h2>
            <p className="text-slate-500 dark:text-slate-400">Tout ce que vous devez savoir pour bien commencer.</p>
          </div>
          <div className="space-y-4">
            {filteredFaq.length > 0 ? (
              filteredFaq.map((item, i) => (
                <div
                  key={i}
                  className={`rounded-3xl border transition-all duration-300 ${
                    openIndex === i 
                      ? 'border-primary/50 bg-primary/[0.02] dark:bg-primary/[0.05]' 
                      : 'border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900'
                  }`}
                >
                  <button
                    className="w-full flex items-center justify-between p-8 text-left font-black text-slate-900 dark:text-white group"
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  >
                    <span className="text-lg md:text-xl group-hover:text-primary transition-colors">{item.question}</span>
                    <div className={`size-10 rounded-xl flex items-center justify-center transition-all ${openIndex === i ? 'bg-primary text-white rotate-180' : 'bg-slate-50 dark:bg-slate-800 text-slate-400'}`}>
                      <span className="material-symbols-outlined">expand_more</span>
                    </div>
                  </button>
                  <div className={`overflow-hidden transition-all duration-500 ${openIndex === i ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
                    <div className="p-8 pt-0 text-slate-500 dark:text-slate-400 leading-relaxed text-lg">
                      <div className="pt-6 border-t border-slate-100 dark:border-slate-800/50">
                        {item.answer}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
               <div className="text-center py-12">
                  <span className="material-symbols-outlined text-5xl text-slate-300 mb-4">search_off</span>
                  <p className="text-slate-500 font-bold">Aucune réponse trouvée pour votre recherche.</p>
               </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full max-w-7xl px-6 mb-24">
        <div className="bg-primary rounded-[48px] p-12 md:p-20 text-center space-y-10 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 left-0 size-80 bg-white/10 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />
          <div className="space-y-6 relative z-10">
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
              Vous n&apos;avez pas trouvé <br /> votre réponse ?
            </h2>
            <p className="text-white/80 text-lg md:text-xl max-w-xl mx-auto leading-relaxed">
              Notre équipe est là pour vous aider. Posez-nous votre question directement et nous vous
              répondrons dans les plus brefs délais.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 relative z-10">
            <Link
              href="/contact"
              className="flex items-center justify-center gap-3 bg-white text-slate-900 px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:scale-105 transition-all shadow-xl shadow-black/10"
            >
              <span className="material-symbols-outlined">mail</span>
              Contactez-nous
            </Link>
            <a
              className="flex items-center justify-center gap-3 bg-slate-900 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-slate-800 transition-all shadow-xl shadow-black/10 border border-white/10"
              href="#"
            >
              <span className="material-symbols-outlined">forum</span>
              Rejoindre le Slack
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
