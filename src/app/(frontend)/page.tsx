'use client'

import React, { useState } from 'react'
import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full relative px-6 py-24 md:py-32 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-40">
           <div className="absolute top-0 right-0 size-[600px] bg-primary/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
           <div className="absolute bottom-0 left-0 size-[600px] bg-accent-yellow/10 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2" />
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
          <div className="flex flex-col gap-10 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white text-[10px] font-black uppercase tracking-widest w-fit mx-auto lg:mx-0 border border-white/10">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              Communauté active au Bénin
            </div>
            <div className="space-y-6">
              <h1 className="text-white text-5xl md:text-8xl font-black leading-[1.1] tracking-tight uppercase">
                La maison des <span className="text-primary italic">Pythonistes</span>
              </h1>
              <p className="text-slate-400 text-lg md:text-xl max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Rejoignez la plus grande communauté de développeurs Python au Bénin. Apprenez,
                partagez et bâtissez le futur technologique ensemble.
              </p>
            </div>
            <div className="flex flex-wrap justify-center lg:justify-start gap-6">
              <Link
                href="/adhesion"
                className="w-full sm:w-auto flex items-center justify-center rounded-2xl h-16 px-10 bg-primary text-white text-xs font-black uppercase tracking-widest shadow-2xl shadow-primary/30 hover:scale-105 active:scale-95 transition-all"
              >
                S&apos;inscrire maintenant
              </Link>
              <Link
                href="/a-propos"
                className="w-full sm:w-auto flex items-center justify-center rounded-2xl h-16 px-10 bg-white/10 text-white border border-white/20 text-xs font-black uppercase tracking-widest hover:bg-white/20 transition-all"
              >
                En savoir plus
              </Link>
            </div>
          </div>
          <div className="relative group">
            <div className="absolute inset-0 bg-primary/20 rounded-[48px] blur-3xl group-hover:bg-primary/30 transition-all duration-700" />
            <div className="relative w-full aspect-square bg-slate-800 rounded-[48px] overflow-hidden shadow-2xl border-[12px] border-white/5 bg-cover bg-center transition-transform duration-700 hover:scale-[1.02]"
              style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBbgD-vz6gXs0Lq0AnLkkLd1JvASdDd_mUiNzrsNbKuPlVi-tAwjkeR1xvOPFM2g0qyG1rslcJSadtJ_2HtZpBH3-ssyWxtozA9Gl67efrHAeYM1F69WVgzLJKJWAoFfiW3lPc14X9LmY41vsVMmwEi6egWWeNOyMcgz-yBpDd3VlUe4EaMIL-lNXbpasTcTESMgqMngtwP-imUTz7GqQPgoaErKNfeP4lj_ZtYKj0SUFdW4oa1ur-UVbqA6tgx89UfGvaZM8bKuPo")' }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-10 left-10 right-10 p-8 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl">
                <p className="text-white text-lg font-black italic leading-tight uppercase tracking-tight">
                  &quot;Le Pythonisme au Bénin n&apos;est pas qu&apos;un langage, c&apos;est une
                  fraternité.&quot;
                </p>
                <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mt-4">Python Bénin Team</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="w-full max-w-7xl px-6 py-12 -mt-16 relative z-20">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <StatCard icon="groups" label="Membres" value="1,200+" color="primary" />
          <StatCard icon="event" label="Événements" value="50+" color="accent-yellow" />
          <StatCard icon="terminal" label="Projets Open Source" value="20+" color="emerald" />
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section className="w-full max-w-7xl px-6 py-32 space-y-20">
        <div className="flex flex-col md:flex-row items-center md:items-end justify-between gap-10">
          <div className="space-y-4 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest w-fit">
              Ne manquez rien
            </div>
            <h2 className="text-slate-900 dark:text-white text-5xl md:text-6xl font-black tracking-tight uppercase">
              Événements <span className="text-primary italic">à venir</span>
            </h2>
            <div className="h-1.5 w-24 bg-primary rounded-full mx-auto md:mx-0" />
          </div>
          <Link
            href="/evenements"
            className="flex items-center gap-3 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-primary hover:text-white transition-all shadow-sm"
          >
            Voir tout l&apos;agenda
            <span className="material-symbols-outlined text-lg">arrow_forward</span>
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          <EventCard
            image="https://lh3.googleusercontent.com/aida-public/AB6AXuDyrfzMvMzFT_b_39DzSVdba6O6HhfVDnL6qLDSgrJ6rwUbXGXpaBAEtaROFNRDa2iIS3Ir9NEbFtOGDXUcFY5gQCjqlUjuwVx_dCdFlqBFJSqiiW7jkIeYsVayzh1-dBbDbAiWkSUObvdE3d3vjx7oA1-lEI9TNCMiecDXvd5ocmSFLqtgZa93BhblUVGZ5nsbNiUyoyvq6Qd-8r9DYZ37WzHDNAioWzddm980OmwJ8l1qcHnOrlV5lJPSpUJ9dTfI_hWJobJQqw8"
            badge="Conférence"
            badgeColor="bg-primary text-white"
            date="15 Octobre 2024"
            title="Python Conf Cotonou"
            location="Cotonou, Bénin"
            locationIcon="location_on"
          />
          <EventCard
            image="https://lh3.googleusercontent.com/aida-public/AB6AXuAs3g1uKk0fhQlNywVTag3YxiQyjS6jwCjueT4oytq4Cz927dAjxP9tjHI6CQ0ivwvZBYqsoB6ruCqdaZnDQWDcjtCXmE3OOEn94gmx3kpT7TekO-oQkAIQmK53tye-aKnOTq230wgzjB8ASCcSDcyf97nB-aQ7t0FfHusw1UaNYD0qSNJkNjPlLiI6p6LS56eppzs8rhIaXKaI7_P8WqsSr0-50xS4Qw2eLZG-tK7vei8DSlulfwve6646mySJ-rVyAyag75avk00"
            badge="Webinaire"
            badgeColor="bg-accent-yellow text-slate-900"
            date="22 Octobre 2024"
            title="Atelier Django Débutant"
            location="En ligne"
            locationIcon="videocam"
          />
          <EventCard
            image="https://lh3.googleusercontent.com/aida-public/AB6AXuAs7nKaCE3jbi47wn5wnBC03JamjwsGs8As3rlKaAH73y6R20wyh6wsetuF56XOchFzMJqDEqfg8D269E0OyzgabAlZLmJRknLyqVRaAbYl0yUIxRoDGjYjB_t1jlQ4ChszqczUtlZr4wBTTMhe4fWkVkZdk4Ei-1K6ltD_Zy06SG7EmQTLU1b-UxcrqI7F7AYFaZsgAPKmtcRCk2tWilbneZyC8WvYsefFFGCP0lyZZgiVGIOXfOIKV9FXzcI12qc1lcMsQy1qHTg"
            badge="Meetup"
            badgeColor="bg-primary text-white"
            date="05 Novembre 2024"
            title="Meetup Data Science"
            location="Parakou, Bénin"
            locationIcon="location_on"
          />
        </div>
      </section>

      {/* CTA Footer Section */}
      <section className="w-full max-w-7xl px-6 pb-32">
        <div className="bg-primary rounded-[48px] p-12 md:p-24 relative overflow-hidden text-center space-y-10 shadow-2xl shadow-primary/20">
           <div className="absolute top-0 right-0 size-96 bg-white/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
           <h2 className="text-4xl md:text-7xl font-black text-white uppercase tracking-tight leading-tight">
             Prêt à hacker <br/> le futur ?
           </h2>
           <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto font-medium">
             Rejoignez des centaines de passionnés et développez vos compétences au sein de la communauté Python Bénin.
           </p>
           <div className="flex justify-center pt-4">
              <Link href="/adhesion" className="bg-white text-primary px-12 py-6 rounded-2xl font-black uppercase tracking-widest text-xs hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-black/10">
                 Rejoindre l&apos;aventure
              </Link>
           </div>
        </div>
      </section>
    </div>
  )
}

function StatCard({
  icon,
  label,
  value,
  color,
}: {
  icon: string
  label: string
  value: string
  color: 'primary' | 'accent-yellow' | 'emerald'
}) {
  const colors = {
    primary: 'bg-primary/10 text-primary',
    'accent-yellow': 'bg-accent-yellow/10 text-slate-800',
    emerald: 'bg-emerald-500/10 text-emerald-600'
  }
  
  return (
    <div className="group flex items-center gap-8 bg-white dark:bg-slate-900 rounded-[32px] p-10 shadow-xl border border-slate-100 dark:border-slate-800 hover:border-primary transition-all duration-500">
      <div
        className={`size-16 flex items-center justify-center ${colors[color]} rounded-2xl group-hover:scale-110 transition-transform duration-500 shadow-inner`}
      >
        <span className="material-symbols-outlined text-3xl font-bold">{icon}</span>
      </div>
      <div>
        <p className="text-slate-500 dark:text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">
          {label}
        </p>
        <p className="text-4xl font-black text-slate-900 dark:text-white uppercase tracking-tight">{value}</p>
      </div>
    </div>
  )
}

function EventCard({
  image,
  badge,
  badgeColor,
  date,
  title,
  location,
  locationIcon,
}: {
  image: string
  badge: string
  badgeColor: string
  date: string
  title: string
  location: string
  locationIcon: string
}) {
  const [subscribed, setSubscribed] = useState(false)

  return (
    <div className="flex flex-col bg-white dark:bg-slate-900 rounded-[40px] overflow-hidden shadow-sm border border-slate-100 dark:border-slate-800 group hover:shadow-2xl transition-all duration-500">
      <div className="relative aspect-[16/10] overflow-hidden">
        <div
          className="w-full h-full bg-slate-200 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
          style={{ backgroundImage: `url("${image}")` }}
        />
        <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/20 transition-colors duration-500" />
        <div
          className={`absolute top-6 left-6 ${badgeColor} text-[10px] font-black px-4 py-1.5 rounded-xl uppercase tracking-widest shadow-lg`}
        >
          {badge}
        </div>
      </div>
      <div className="p-10 flex flex-col gap-6">
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400 text-[10px] font-black uppercase tracking-widest">
            <span className="material-symbols-outlined text-primary text-xl">calendar_month</span>
            {date}
          </div>
          <h4 className="text-slate-900 dark:text-white text-2xl font-black leading-tight uppercase tracking-tight group-hover:text-primary transition-colors">
            {title}
          </h4>
          <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400 text-sm font-medium">
            <span className="material-symbols-outlined text-primary text-xl">{locationIcon}</span>
            <span>{location}</span>
          </div>
        </div>
        <button 
          onClick={() => { setSubscribed(true); setTimeout(() => setSubscribed(false), 3000) }}
          className={`mt-4 w-full py-5 rounded-2xl font-black uppercase tracking-widest text-[10px] transition-all shadow-xl ${
            subscribed 
              ? 'bg-emerald-500 text-white shadow-emerald-500/20' 
              : 'bg-slate-900 dark:bg-slate-800 text-white hover:bg-primary dark:hover:bg-primary shadow-black/10'
          }`}
        >
          {subscribed ? 'Inscrit avec succès !' : 'Réserver ma place'}
        </button>
      </div>
    </div>
  )
}
