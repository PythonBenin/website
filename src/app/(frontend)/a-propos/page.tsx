import React from 'react'
import Link from 'next/link'

export const metadata = {
  title: 'À Propos — Python Bénin',
  description: 'Découvrez l\'histoire, la mission et l\'équipe derrière la communauté Python Bénin.',
}

export default function AproposPage() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full max-w-7xl px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-widest w-fit">
              Notre Histoire
            </div>
            <h1 className="text-slate-900 dark:text-white text-5xl md:text-7xl font-black leading-tight tracking-tight">
              Propulser l&apos;innovation par la <span className="text-primary">communauté</span>
            </h1>
            <p className="text-slate-600 dark:text-slate-400 text-lg md:text-xl leading-relaxed max-w-2xl">
              Depuis 2018, Python Bénin rassemble les passionnés de technologie pour créer un écosystème numérique fort, inclusif et tourné vers l&apos;avenir.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
               <Link href="/adhesion" className="px-8 py-4 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/20 hover:scale-105 transition-transform uppercase tracking-widest text-sm">
                Nous rejoindre
              </Link>
              <Link href="/contact" className="px-8 py-4 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-black rounded-2xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 transition-all uppercase tracking-widest text-sm">
                Nous contacter
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-[40px] overflow-hidden bg-slate-200 shadow-2xl relative group">
              <div className="absolute inset-0 bg-primary/20 mix-blend-multiply group-hover:opacity-0 transition-opacity duration-700" />
              <div className="size-full bg-slate-300 dark:bg-slate-800 flex items-center justify-center">
                 <span className="material-symbols-outlined text-[120px] text-white/20 select-none">diversity_3</span>
              </div>
            </div>
            {/* Floating stats */}
            <div className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-800 animate-bounce-slow">
              <p className="text-3xl font-black text-primary">6+</p>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Années d&apos;impact</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="w-full bg-slate-50 dark:bg-slate-900/50 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white">Notre Mission</h2>
            <p className="text-slate-500 dark:text-slate-400 text-lg">
              Nous nous engageons à démocratiser l&apos;accès à la programmation Python et à favoriser l&apos;excellence technique au Bénin.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <ValueCard 
              icon="school" 
              title="Éducation" 
              desc="Ateliers gratuits et mentorat pour former la prochaine génération de développeurs béninois." 
            />
            <ValueCard 
              icon="favorite" 
              title="Inclusion" 
              desc="Une communauté ouverte à tous, quel que soit le genre, le niveau ou le parcours." 
            />
            <ValueCard 
              icon="code" 
              title="Open Source" 
              desc="Encourager la contribution aux projets qui résolvent des problèmes locaux." 
            />
          </div>
        </div>
      </section>

      {/* Team / Leadership Preview */}
      <section className="w-full max-w-7xl px-6 py-24">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white">Le Leadership</h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-xl">
              Une équipe de bénévoles passionnés qui consacrent leur temps à faire grandir la communauté.
            </p>
          </div>
          <Link href="/contact" className="text-primary font-black flex items-center gap-2 hover:underline">
            Rejoindre l&apos;équipe <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { name: 'Sènami K.', role: 'Présidente', avatar: 'SK' },
            { name: 'Moussa B.', role: 'Community Manager', avatar: 'MB' },
            { name: 'Alice M.', role: 'Tech Lead', avatar: 'AM' },
            { name: 'Koffi D.', role: 'Trésorier', avatar: 'KD' },
          ].map((member, i) => (
            <div key={i} className="flex flex-col items-center text-center space-y-4 group">
              <div className="size-32 rounded-3xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-2xl font-black text-primary border-2 border-transparent group-hover:border-primary transition-all">
                {member.avatar}
              </div>
              <div>
                <p className="font-black text-slate-900 dark:text-white">{member.name}</p>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

function ValueCard({ icon, title, desc }: { icon: string; title: string; desc: string }) {
  return (
    <div className="p-10 rounded-[40px] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none space-y-6 hover:-translate-y-2 transition-all">
      <div className="size-16 rounded-2xl bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/30">
        <span className="material-symbols-outlined text-3xl">{icon}</span>
      </div>
      <h3 className="text-2xl font-black text-slate-900 dark:text-white">{title}</h3>
      <p className="text-slate-500 dark:text-slate-400 leading-relaxed">{desc}</p>
    </div>
  )
}
