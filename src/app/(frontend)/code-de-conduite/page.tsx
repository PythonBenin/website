'use client'

import React from 'react'
import Link from 'next/link'

export default function CodeDeConduitePage() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full bg-slate-900 py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-50">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.1),transparent_70%)]" />
        </div>
        <div className="max-w-7xl mx-auto text-center space-y-8 relative z-10">
          <div className="space-y-6">
             <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-[10px] font-black uppercase tracking-widest w-fit border border-white/10">
              Gouvernance
            </div>
            <h1 className="text-white text-5xl md:text-7xl font-black tracking-tight leading-tight">
              Code de <span className="text-primary italic">Conduite</span>
            </h1>
            <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Construire une communauté sûre, accueillante et inclusive pour tous les Pythonistes au Bénin.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl w-full px-6 py-12 flex flex-col gap-12 -mt-12 relative z-20">
        <div className="bg-white dark:bg-slate-900 rounded-[48px] p-8 md:p-20 shadow-2xl border border-slate-100 dark:border-slate-800 space-y-20">
          
          {/* Our Commitment */}
          <section className="space-y-8">
            <div className="space-y-4">
               <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white uppercase tracking-tight flex items-center gap-4">
                <span className="size-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shadow-inner">
                    <span className="material-symbols-outlined text-2xl">verified_user</span>
                </span>
                Notre Engagement
              </h2>
              <div className="h-1 w-20 bg-primary rounded-full" />
            </div>
            <p className="text-slate-500 dark:text-slate-400 text-lg md:text-xl leading-relaxed max-w-5xl">
              Python Bénin s&apos;engage à fournir une expérience respectueuse, inclusive et sans
              harcèlement pour tous, indépendamment de l&apos;identité de genre et de
              l&apos;expression, de l&apos;orientation sexuelle, du handicap, de l&apos;apparence
              physique, de la taille corporelle, de la race, de l&apos;âge ou de la religion. Nous ne
              tolérons aucune forme de harcèlement envers les membres de la communauté.
            </p>
          </section>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Expected Behavior */}
            <section className="bg-slate-50 dark:bg-slate-800/30 p-10 md:p-12 rounded-[40px] border border-slate-100 dark:border-slate-800 space-y-8">
              <h3 className="text-slate-900 dark:text-white text-2xl font-black uppercase tracking-tight flex items-center gap-4">
                <span className="size-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                    <span className="material-symbols-outlined">check_circle</span>
                </span>
                Comportement Attendu
              </h3>
              <ul className="space-y-6">
                {[
                  'Être aimable et attentionné envers les autres.',
                  'Utiliser un langage accueillant et inclusif.',
                  "Respecter les différents points de vue et expériences.",
                  'Accepter gracieusement les critiques constructives.',
                  'Se concentrer sur ce qui est le mieux pour la communauté.',
                ].map((item) => (
                  <li key={item} className="flex gap-4 items-start text-slate-600 dark:text-slate-400 font-medium">
                    <span className="size-2 bg-emerald-500 rounded-full mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Unacceptable Behavior */}
            <section className="bg-red-50/50 dark:bg-red-900/5 p-10 md:p-12 rounded-[40px] border border-red-100/50 dark:border-red-900/20 space-y-8">
              <h3 className="text-slate-900 dark:text-white text-2xl font-black uppercase tracking-tight flex items-center gap-4">
                <span className="size-10 rounded-xl bg-red-500/10 text-red-500 flex items-center justify-center">
                    <span className="material-symbols-outlined">cancel</span>
                </span>
                Inacceptable
              </h3>
              <ul className="space-y-6">
                {[
                  'Harcèlement ou comportement discriminatoire.',
                  'Harcèlement public ou privé de toute nature.',
                  'Trolling, commentaires insultants ou dérogatoires.',
                  "Publication d'informations privées sans permission.",
                  'Attention sexuelle non sollicitée ou avances.',
                ].map((item) => (
                  <li key={item} className="flex gap-4 items-start text-slate-600 dark:text-slate-400 font-medium">
                    <span className="size-2 bg-red-500 rounded-full mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Reporting */}
          <section className="space-y-12">
            <div className="flex flex-col lg:flex-row gap-16 items-start">
              <div className="flex-1 space-y-8">
                <div className="space-y-4">
                    <h2 className="text-3xl font-black text-slate-900 dark:text-white uppercase tracking-tight">
                        Signaler un incident
                    </h2>
                    <div className="h-1 w-20 bg-primary rounded-full" />
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-lg leading-relaxed">
                  Si vous êtes victime de harcèlement, si vous constatez que quelqu&apos;un d&apos;autre
                  est harcelé, ou si vous avez d&apos;autres préoccupations, veuillez contacter les
                  organisateurs de Python Bénin immédiatement.
                </p>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-4 p-8 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl shadow-sm hover:border-primary transition-all group">
                    <div className="size-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                        <span className="material-symbols-outlined text-2xl">mail</span>
                    </div>
                    <div>
                      <p className="font-black text-xs uppercase tracking-widest text-slate-400 mb-1">Email direct</p>
                      <a className="text-slate-900 dark:text-white font-black text-lg hover:text-primary transition-colors" href="mailto:coc@pythonbenin.org">
                        coc@pythonbenin.org
                      </a>
                    </div>
                  </div>
                  <div className="flex flex-col gap-4 p-8 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl shadow-sm hover:border-primary transition-all group">
                    <div className="size-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                        <span className="material-symbols-outlined text-2xl">chat</span>
                    </div>
                    <div>
                      <p className="font-black text-xs uppercase tracking-widest text-slate-400 mb-1">Anonyme</p>
                      <Link className="text-slate-900 dark:text-white font-black text-lg hover:text-primary transition-colors" href="/contact">
                        Via formulaire
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-full lg:w-80 shrink-0 bg-slate-900 rounded-[40px] p-10 text-white space-y-8 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 size-40 bg-primary/10 rounded-full blur-3xl" />
                <h4 className="font-black text-xl uppercase tracking-widest">Application</h4>
                <p className="text-sm text-slate-400 leading-relaxed relative z-10">
                  Les participants invités à cesser tout comportement harcelant sont tenus de se
                  conformer immédiatement. Les organisateurs peuvent prendre toute mesure qu&apos;ils
                  jugent appropriée, y compris un avertissement ou l&apos;expulsion de la
                  communauté.
                </p>
                <div className="flex items-center gap-3 text-primary relative z-10 pt-4">
                  <span className="material-symbols-outlined text-3xl">security</span>
                  <span className="text-xs uppercase tracking-widest font-black">
                    Espace Sûr
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* PSF Credit */}
          <footer className="pt-12 border-t border-slate-100 dark:border-slate-800 text-center">
            <p className="text-slate-400 text-sm italic">
              Ce Code de Conduite est adapté du{' '}
              <a className="text-primary font-bold hover:underline" href="https://www.python.org/psf/conduct/">
                Code de Conduite de la PSF
              </a>
              .
            </p>
          </footer>
        </div>
      </div>
    </div>
  )
}
