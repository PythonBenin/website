'use client'

import React, { useState } from 'react'
import Link from 'next/link'

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-12 px-6 md:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="flex min-h-[320px] flex-col gap-6 bg-primary rounded-[40px] items-center justify-center p-8 text-center relative overflow-hidden shadow-2xl shadow-primary/20">
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <div className="absolute -top-20 -left-20 w-64 h-64 bg-accent-yellow rounded-full blur-3xl" />
              <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-white rounded-full blur-3xl" />
            </div>
            <div className="relative z-10 flex flex-col gap-4 max-w-2xl">
              <h1 className="text-white text-4xl md:text-6xl font-black leading-tight tracking-tight">
                Contactez-nous
              </h1>
              <p className="text-white/90 text-base md:text-lg font-medium leading-relaxed">
                Une question sur nos événements ? Un projet de partenariat ou envie de rejoindre la
                communauté ? L&apos;équipe Python Bénin est à votre écoute.
              </p>
              <div className="flex flex-wrap justify-center gap-4 mt-2">
                <span className="flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full text-white text-xs font-black uppercase tracking-widest backdrop-blur-md border border-white/10">
                  <span className="material-symbols-outlined text-sm">mail</span> contact@python.bj
                </span>
                <span className="flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full text-white text-xs font-black uppercase tracking-widest backdrop-blur-md border border-white/10">
                  <span className="material-symbols-outlined text-sm">location_on</span> Cotonou, Bénin
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-12 px-6 md:px-20 max-w-6xl mx-auto mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form Container */}
          <div className="bg-white dark:bg-slate-900 p-8 md:p-12 rounded-[40px] shadow-sm border border-slate-100 dark:border-slate-800 relative overflow-hidden">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center animate-in fade-in zoom-in duration-500">
                <div className="size-20 rounded-full bg-emerald-500 text-white flex items-center justify-center mb-6 shadow-xl shadow-emerald-500/20">
                  <span className="material-symbols-outlined text-4xl">check</span>
                </div>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">Message envoyé !</h2>
                <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-xs">
                  Merci de nous avoir contactés. Notre équipe vous répondra dans les plus brefs délais (généralement sous 24-48h).
                </p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="px-8 py-4 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-black rounded-2xl hover:bg-slate-200 transition-all uppercase tracking-widest text-xs"
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <>
                <h2 className="text-3xl font-black mb-8 text-slate-900 dark:text-white flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary text-4xl">chat</span>
                  Envoyez un message
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-black uppercase tracking-widest text-slate-500">Nom complet</label>
                      <input
                        className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-6 py-4 text-sm focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all dark:text-white"
                        placeholder="Jean Kouandété"
                        required
                        type="text"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-black uppercase tracking-widest text-slate-500">Email</label>
                      <input
                        className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-6 py-4 text-sm focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all dark:text-white"
                        placeholder="jean@exemple.bj"
                        required
                        type="email"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-black uppercase tracking-widest text-slate-500">Organisation</label>
                      <input
                        className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-6 py-4 text-sm focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all dark:text-white"
                        placeholder="Ma Startup / Ecole"
                        type="text"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-black uppercase tracking-widest text-slate-500">Sujet</label>
                      <select className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-6 py-4 text-sm focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all dark:text-white appearance-none">
                        <option>Demande d&apos;information générale</option>
                        <option>Devenir Membre</option>
                        <option>Partenariats &amp; Sponsoring</option>
                        <option>Questions sur les événements</option>
                        <option>Autre</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-500">Votre message</label>
                    <textarea
                      className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-6 py-4 text-sm focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all resize-none dark:text-white"
                      placeholder="Dites-nous comment nous pouvons vous aider..."
                      rows={5}
                      required
                    />
                  </div>
                  <button
                    className="w-full py-5 bg-primary text-white font-black rounded-2xl hover:shadow-xl hover:shadow-primary/20 transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-sm"
                    type="submit"
                  >
                    <span className="material-symbols-outlined text-xl">send</span>
                    Envoyer le message
                  </button>
                </form>
              </>
            )}
          </div>

          {/* Information Sidebar */}
          <div className="flex flex-col gap-8">
            {/* Address & Location */}
            <div className="bg-white dark:bg-slate-900 p-8 md:p-12 rounded-[40px] shadow-sm border border-slate-100 dark:border-slate-800 space-y-8">
              <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-3xl">location_city</span>
                Siège Social
              </h2>
              <div className="space-y-6">
                <div className="flex gap-5">
                  <div className="size-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 text-primary shadow-inner">
                    <span className="material-symbols-outlined">pin_drop</span>
                  </div>
                  <div>
                    <h3 className="font-black text-slate-900 dark:text-white text-lg">Adresse</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                      Carré 1242, Quartier Fidjrossè, Cotonou, Bénin
                    </p>
                  </div>
                </div>
                <div className="flex gap-5">
                  <div className="size-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 text-primary shadow-inner">
                    <span className="material-symbols-outlined">schedule</span>
                  </div>
                  <div>
                    <h3 className="font-black text-slate-900 dark:text-white text-lg">Horaires</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                      Lundi - Vendredi: 09h00 - 18h00
                    </p>
                  </div>
                </div>
              </div>
              {/* Map Placeholder */}
              <div className="relative rounded-[32px] overflow-hidden h-56 bg-slate-100 dark:bg-slate-800 group cursor-pointer shadow-inner">
                <div className="absolute inset-0 flex items-center justify-center flex-col gap-3 group-hover:scale-110 transition-transform duration-700">
                  <span className="material-symbols-outlined text-slate-300 dark:text-slate-700 text-6xl">map</span>
                </div>
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-4 left-4 right-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-4 rounded-2xl shadow-xl flex items-center justify-between gap-3 border border-white/20">
                  <div className="flex items-center gap-3">
                    <div className="size-10 bg-accent-yellow rounded-xl flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-slate-900 text-xl">assistant_navigation</span>
                    </div>
                    <span className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-widest">Google Maps</span>
                  </div>
                  <span className="material-symbols-outlined text-slate-400">open_in_new</span>
                </div>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="bg-slate-900 dark:bg-slate-950 p-8 md:p-12 rounded-[40px] text-white relative overflow-hidden shadow-xl">
              <div className="absolute top-0 right-0 size-40 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <div className="relative z-10">
                <h2 className="text-2xl font-black mb-4">Communauté</h2>
                <p className="text-slate-400 text-sm mb-8 leading-relaxed">
                  Suivez-nous et rejoignez nos espaces de discussion pour ne rien rater des opportunités.
                </p>
                <div className="grid grid-cols-1 gap-3">
                  {[
                    { icon: 'tag', label: 'Twitter (X)' },
                    { icon: 'groups', label: 'LinkedIn' },
                    { icon: 'forum', label: 'Slack / Discord' },
                  ].map((social) => (
                    <a
                      key={social.label}
                      className="flex items-center justify-between px-6 py-4 bg-white/5 rounded-2xl text-sm font-black text-white border border-white/10 hover:bg-white/10 hover:border-primary/50 transition-all uppercase tracking-widest"
                      href="#"
                    >
                      <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-primary">{social.icon}</span>
                        {social.label}
                      </div>
                      <span className="material-symbols-outlined text-sm opacity-40">arrow_forward_ios</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
