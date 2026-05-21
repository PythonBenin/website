'use client'

import React, { useState } from 'react'
import Link from 'next/link'

export default function AdhesionPage() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="flex flex-col items-center">
      <div className="flex flex-col max-w-7xl w-full px-6 py-10 gap-20">
        {/* Hero Section */}
        <section className="w-full">
          <div className="relative overflow-hidden rounded-[40px] min-h-[500px] flex items-center bg-slate-900 shadow-2xl">
            <div
              className="absolute inset-0 opacity-40 bg-cover bg-center transition-transform duration-1000 hover:scale-105"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA246vBcFCZTkCuOYVwh6kE9K15PA12Xb5H4NsasW-zUt802nKtW876NPFduPyR2uQET0ryXFmVpMIB0zrN5J2B3PI9h84W469Hd1htMa-JkqwRVCn_6jayOkztYt30tExTpUMnwOpImztGzXJ-zRX2qXZoLqOq-56jn1T7DCwGOqbaEjUBrkhaNxMReO14sLroPFsjYoHQQLuPtV3H7U7bWnkcuRll1oWcjWAgtDDLqlcJpIEWwwmaQ4LkigjJ-FNU6HmvZTO3_fw")',
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/60 to-transparent" />
            <div className="relative z-10 px-8 py-16 md:px-20 flex flex-col gap-8 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary border border-primary/30 text-xs font-black uppercase tracking-widest w-fit">
                Rejoignez-nous
              </div>
              <h1 className="text-white text-5xl md:text-7xl font-black leading-tight tracking-tight">
                Bâtissons ensemble l&apos;avenir <span className="text-primary italic">numérique</span> du Bénin
              </h1>
              <p className="text-slate-300 text-lg md:text-xl font-medium leading-relaxed">
                Devenez membre d&apos;une communauté dynamique. Accédez à des ressources exclusives, du mentorat et un réseau de passionnés.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  className="bg-primary text-white px-10 py-4 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-105 transition-all"
                  href="#form"
                >
                  Devenir membre
                </a>
                <a
                  className="bg-white/10 text-white backdrop-blur-md border border-white/20 px-10 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-white/20 transition-all"
                  href="#partners"
                >
                  Nos Partenaires
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Membership Benefits */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: 'groups', title: 'Mentorat', desc: 'Accès privilégié à des experts seniors et accompagnement personnalisé pour votre carrière.' },
            { icon: 'school', title: 'Formations', desc: 'Réductions exclusives sur tous nos ateliers certifiants et bootcamps intensifs.' },
            { icon: 'work', title: 'Opportunités', desc: "Canal dédié pour les offres d'emploi locales et internationales de nos partenaires." },
            { icon: 'language', title: 'Réseautage', desc: 'Invitations VIP à nos meetups trimestriels et événements de networking privés.' },
          ].map((benefit) => (
            <div
              key={benefit.title}
              className="flex flex-col gap-6 p-8 bg-white dark:bg-slate-900 rounded-[32px] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-2xl transition-all group"
            >
              <div className="text-primary size-14 flex items-center justify-center rounded-2xl bg-primary/10 group-hover:bg-primary group-hover:text-white transition-colors duration-500 shadow-inner">
                <span className="material-symbols-outlined text-3xl">{benefit.icon}</span>
              </div>
              <div className="space-y-3">
                <h3 className="text-slate-900 dark:text-white text-xl font-black">{benefit.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                  {benefit.desc}
                </p>
              </div>
            </div>
          ))}
        </section>

        {/* Registration Form & Info */}
        <section className="grid grid-cols-1 lg:grid-cols-5 gap-12 py-10" id="form">
          <div className="lg:col-span-3 bg-white dark:bg-slate-900 p-8 md:p-12 rounded-[40px] border border-slate-100 dark:border-slate-800 shadow-sm relative overflow-hidden">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-20 text-center animate-in fade-in zoom-in duration-500">
                <div className="size-24 rounded-full bg-emerald-500 text-white flex items-center justify-center mb-8 shadow-xl shadow-emerald-500/20">
                  <span className="material-symbols-outlined text-5xl">verified</span>
                </div>
                <h2 className="text-4xl font-black text-slate-900 dark:text-white mb-4">Bienvenue à bord !</h2>
                <p className="text-slate-500 dark:text-slate-400 mb-10 max-w-sm text-lg">
                  Votre demande d&apos;adhésion a été reçue. Nous allons l&apos;étudier et vous reviendrons très vite pour valider votre inscription.
                </p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="px-10 py-4 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-black rounded-2xl hover:bg-slate-200 transition-all uppercase tracking-widest text-xs"
                >
                  Envoyer une autre demande
                </button>
              </div>
            ) : (
              <>
                <h2 className="text-3xl font-black mb-8 flex items-center gap-4 text-slate-900 dark:text-white">
                  <span className="material-symbols-outlined text-primary text-4xl">person_add</span>
                  Formulaire d&apos;adhésion
                </h2>
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-slate-500">Nom complet</label>
                      <input
                        className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-6 py-4 text-sm focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all dark:text-white"
                        placeholder="Jean Dupont"
                        required
                        type="text"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-slate-500">Email</label>
                      <input
                        className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-6 py-4 text-sm focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all dark:text-white"
                        placeholder="jean@exemple.com"
                        required
                        type="email"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-slate-500">Type de membre</label>
                      <select className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-6 py-4 text-sm focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all dark:text-white appearance-none">
                        <option>Étudiant (Gratuit)</option>
                        <option>Professionnel (Individuel)</option>
                        <option>Entreprise / Sponsor</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-slate-500">Ville</label>
                      <input
                        className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-6 py-4 text-sm focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all dark:text-white"
                        placeholder="Cotonou"
                        required
                        type="text"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-500">
                      Pourquoi souhaitez-vous nous rejoindre ?
                    </label>
                    <textarea
                      className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-6 py-4 text-sm focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all resize-none dark:text-white"
                      placeholder="Partagez vos motivations..."
                      rows={4}
                      required
                    />
                  </div>
                  <button
                    className="w-full bg-primary text-white py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:shadow-2xl hover:shadow-primary/30 transition-all shadow-xl shadow-primary/10"
                    type="submit"
                  >
                    Envoyer ma demande
                  </button>
                </form>
              </>
            )}
          </div>
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-primary text-white p-10 rounded-[40px] shadow-2xl relative overflow-hidden">
              <div className="relative z-10 space-y-6">
                <h3 className="text-2xl font-black">Besoin d&apos;aide ?</h3>
                <p className="opacity-90 leading-relaxed">
                  Notre équipe est là pour répondre à vos questions concernant les modalités d&apos;adhésion ou les niveaux de sponsoring.
                </p>
                <div className="space-y-4 pt-4">
                  <div className="flex items-center gap-4">
                    <div className="size-10 rounded-xl bg-white/20 flex items-center justify-center">
                      <span className="material-symbols-outlined text-xl">mail</span>
                    </div>
                    <span className="font-bold">contact@python-benin.bj</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="size-10 rounded-xl bg-white/20 flex items-center justify-center">
                      <span className="material-symbols-outlined text-xl">call</span>
                    </div>
                    <span className="font-bold">+229 01 23 45 67 89</span>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-12 -right-12 size-48 bg-white/10 rounded-full blur-3xl" />
            </div>
            <div className="p-10 border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-[40px] shadow-sm space-y-6">
              <div className="size-12 rounded-2xl bg-accent-yellow flex items-center justify-center text-slate-900 shadow-lg shadow-accent-yellow/20">
                <span className="material-symbols-outlined font-black">corporate_fare</span>
              </div>
              <h4 className="font-black text-xl text-slate-900 dark:text-white">Contribution Entreprise</h4>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                Les entreprises partenaires bénéficient d&apos;une visibilité accrue lors de nos événements et d&apos;un accès privilégié à notre talent pool.
              </p>
              <a className="text-primary font-black text-sm inline-flex items-center gap-2 hover:underline group" href="#">
                Dossier de sponsoring 
                <span className="material-symbols-outlined text-base group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </a>
            </div>
          </div>
        </section>

        {/* Partners Showcase */}
        <section className="py-20 border-t border-slate-100 dark:border-slate-800" id="partners">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-black text-slate-900 dark:text-white">Ils nous font confiance</h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
              Ces organisations visionnaires soutiennent activement l&apos;écosystème Python au Bénin.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-12 items-center justify-items-center opacity-50 hover:opacity-100 transition-opacity duration-700">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-12 w-32 bg-slate-200 dark:bg-slate-800 rounded-lg animate-pulse" />
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-slate-900 dark:bg-primary rounded-[40px] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-br from-primary to-slate-900 opacity-50" />
          <div className="relative z-10 flex flex-col items-center gap-8">
            <h2 className="text-4xl md:text-6xl font-black tracking-tight">Prêt à propulser votre carrière ?</h2>
            <p className="max-w-2xl text-slate-300 text-lg md:text-xl font-medium leading-relaxed">
              Rejoignez plus de 1,200 développeurs déjà membres. Apprenez des meilleurs et faites briller vos projets.
            </p>
            <button 
              onClick={() => {
                const el = document.getElementById('form');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-white text-slate-900 px-12 py-5 rounded-2xl font-black uppercase tracking-widest hover:scale-105 transition-all shadow-xl shadow-black/20"
            >
              Adhérer maintenant
            </button>
          </div>
          <div className="absolute -top-20 -left-20 size-64 bg-white/5 rounded-full blur-3xl" />
        </section>
      </div>
    </div>
  )
}
