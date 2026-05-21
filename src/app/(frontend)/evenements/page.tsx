'use client'

import React, { useState } from 'react'
import Link from 'next/link'

type Meetup = {
  id: string
  day: string
  month: string
  year: string
  type: string
  typeColor: string
  typeIcon: string
  title: string
  description: string
  longDescription?: string
  time: string
  location: string
  startTime: string // Format: 20241024T180000Z
  endTime: string   // Format: 20241024T200000Z
  capacity?: number
  speakers?: { name: string; role: string; avatar: string }[]
}

const upcomingMeetups: Meetup[] = [
  {
    id: 'meetup-01',
    day: '24',
    month: 'Oct',
    year: '2024',
    type: 'Workshop',
    typeColor: 'text-primary bg-primary/10',
    typeIcon: 'school',
    title: 'Introduction à Fast API & AsyncIO',
    description: 'Apprenez à créer des APIs haute performance avec les frameworks modernes de Python. Session pratique incluse.',
    longDescription: 'Dans cet atelier intensif, nous explorerons les bases de FastAPI, un framework web moderne et performant. Nous verrons comment utiliser AsyncIO pour gérer la concurrence et optimiser vos applications. Au programme : création de routes, validation de données avec Pydantic, et déploiement rapide.',
    time: '18:00 WAT',
    location: 'Cotonou Hub',
    startTime: '20241024T170000Z',
    endTime: '20241024T190000Z',
    capacity: 40,
    speakers: [{ name: 'Sènami K.', role: 'Senior Dev @ Python Bénin', avatar: 'SK' }]
  },
  {
    id: 'meetup-02',
    day: '05',
    month: 'Nov',
    year: '2024',
    type: 'Networking',
    typeColor: 'text-emerald-600 bg-emerald-500/10',
    typeIcon: 'groups',
    title: 'Pythonista Coffee & Code Night',
    description: 'Événement de networking décontracté pour discuter de projets, aider les débutants et partager les nouvelles communautaires.',
    longDescription: 'Une soirée conviviale pour rencontrer vos pairs. Que vous soyez expert ou débutant, venez avec vos questions ou vos projets. C\'est l\'occasion parfaite pour networker dans une ambiance détendue autour d\'un café (ou d\'un thé !). Pas d\'agenda strict, juste du partage.',
    time: '19:30 WAT',
    location: 'Parakou Digital Hub',
    startTime: '20241105T183000Z',
    endTime: '20241105T203000Z',
    capacity: 25,
    speakers: [{ name: 'Moussa B.', role: 'Community Lead', avatar: 'MB' }]
  },
  {
    id: 'meetup-03',
    day: '12',
    month: 'Dec',
    year: '2024',
    type: 'Conférence',
    typeColor: 'text-purple-600 bg-purple-500/10',
    typeIcon: '',
    title: 'Data Science & Python au Bénin',
    description: 'Retour d\'expérience sur l\'utilisation de Python dans les entreprises béninoises pour l\'analyse de données.',
    longDescription: 'Comment les entreprises locales utilisent-elles Python pour prendre des décisions basées sur les données ? Cette conférence présentera des cas concrets d\'utilisation de Pandas, Scikit-learn et Streamlit dans le contexte économique béninois.',
    time: '14:00 WAT',
    location: 'Abomey-Calavi',
    startTime: '20241212T130000Z',
    endTime: '20241212T160000Z',
    capacity: 100,
    speakers: [
      { name: 'Dr. Koffi', role: 'Data Scientist', avatar: 'DK' },
      { name: 'Alice M.', role: 'ML Engineer', avatar: 'AM' }
    ]
  }
]

export default function EvenementsPage() {
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list')
  const [selectedEvent, setSelectedEvent] = useState<Meetup | null>(null)

  const addToCalendar = (e: React.MouseEvent, meetup: Meetup) => {
    e.stopPropagation()
    const url = `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(meetup.title)}&details=${encodeURIComponent(meetup.description)}&location=${encodeURIComponent(meetup.location)}&dates=${meetup.startTime}/${meetup.endTime}`
    window.open(url, '_blank')
  }

  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full max-w-7xl px-6 py-16 border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="flex flex-col gap-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider w-fit">
              <span className="material-symbols-outlined text-sm">rocket_launch</span>
              Communauté active
            </div>
            <h1 className="text-slate-900 dark:text-white text-4xl md:text-6xl font-black leading-tight tracking-tight">
              Élevez votre parcours <span className="text-primary">Python</span> au Bénin
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg md:text-xl leading-relaxed">
              Rejoignez la vibrante communauté Python au Bénin. Meetups, ateliers, PyCon :
              apprenez, partagez et grandissez ensemble.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button 
              onClick={() => window.open('https://calendar.google.com/calendar/u/0/r?cid=python.bj', '_blank')}
              className="flex items-center gap-2 rounded-xl h-12 px-6 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-sm font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-all shadow-sm"
            >
              <span className="material-symbols-outlined text-[18px]">calendar_add_on</span>
              S&apos;abonner
            </button>
            <Link
              href="/adhesion"
              className="flex items-center gap-2 rounded-xl h-12 px-6 bg-primary text-white text-sm font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
            >
              <span className="material-symbols-outlined text-[18px]">campaign</span>
              Devenir Sponsor
            </Link>
          </div>
        </div>
      </section>

      <div className="w-full max-w-7xl px-6 py-12 space-y-20">
        {/* Featured Section */}
        <section className="relative overflow-hidden rounded-3xl bg-slate-900 shadow-2xl">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/30 to-transparent pointer-events-none" />
          <div className="relative z-10 flex flex-col lg:flex-row gap-10 items-stretch">
            <div className="flex-1 p-8 md:p-14 space-y-8 text-white">
              <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-primary/20 text-primary border border-primary/30 text-xs font-black uppercase tracking-widest">
                Événement Annuel
              </div>
              <div className="space-y-4">
                <h2 className="text-4xl md:text-6xl font-black leading-none">PyCon Bénin 2024</h2>
                <p className="text-slate-300 text-lg md:text-xl max-w-xl leading-relaxed">
                  Le plus grand rassemblement de développeurs Python en Afrique de l&apos;Ouest. Trois jours intensifs de talks, sprints et networking.
                </p>
              </div>
              <div className="flex flex-wrap gap-x-8 gap-y-4">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-lg bg-white/10 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">event</span>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-bold uppercase">Date</p>
                    <p className="font-bold">15-17 Novembre 2024</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-lg bg-white/10 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">location_on</span>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-bold uppercase">Lieu</p>
                    <p className="font-bold">Palais des Congrès, Cotonou</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-4 pt-4">
                <button className="rounded-xl h-14 px-10 bg-primary text-white font-black text-base shadow-xl shadow-primary/30 hover:scale-105 transition-transform">
                  Réserver mon billet
                </button>
                <button className="rounded-xl h-14 px-10 bg-white/10 text-white font-bold text-base border border-white/20 hover:bg-white/20 transition-all">
                  En savoir plus
                </button>
              </div>
            </div>
            <div className="lg:w-[450px] shrink-0 bg-slate-800 relative min-h-[300px]">
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-slate-900 opacity-60" />
              <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                 <span className="material-symbols-outlined text-[200px] text-white/10 select-none">terminal</span>
              </div>
            </div>
          </div>
        </section>

        {/* Main Feed */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8 space-y-10">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-3xl font-black text-slate-900 dark:text-white">Prochains Meetups</h3>
                <p className="text-slate-500 text-sm mt-1">Cliquez sur un événement pour voir les détails et réserver</p>
              </div>
              <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
                <button 
                  onClick={() => setViewMode('list')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${
                    viewMode === 'list' 
                      ? 'bg-white dark:bg-slate-700 shadow-md text-primary' 
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  <span className="material-symbols-outlined text-base">view_list</span>
                  Liste
                </button>
                <button 
                  onClick={() => setViewMode('grid')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${
                    viewMode === 'grid' 
                      ? 'bg-white dark:bg-slate-700 shadow-md text-primary' 
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  <span className="material-symbols-outlined text-base">grid_view</span>
                  Grille
                </button>
              </div>
            </div>
            
            <div className={viewMode === 'list' ? 'space-y-6' : 'grid grid-cols-1 md:grid-cols-2 gap-8'}>
              {upcomingMeetups.map((meetup) => (
                <MeetupCard 
                  key={meetup.id} 
                  meetup={meetup} 
                  mode={viewMode}
                  onOpenDetails={() => setSelectedEvent(meetup)}
                  onAddCalendar={(e) => addToCalendar(e, meetup)}
                />
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-8">
            <div className="bg-primary rounded-3xl p-8 text-white relative overflow-hidden group shadow-2xl shadow-primary/20">
              <div className="absolute -top-10 -right-10 size-40 bg-white/10 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-700" />
              <div className="relative z-10 space-y-6">
                <div className="size-14 rounded-2xl bg-white/20 flex items-center justify-center">
                  <span className="material-symbols-outlined text-3xl">mic</span>
                </div>
                <div className="space-y-2">
                  <h4 className="text-2xl font-black leading-tight">Envie de partager votre savoir ?</h4>
                  <p className="text-primary-100 text-sm opacity-90 leading-relaxed">
                    Nous recherchons des conférenciers pour nos meetups mensuels. Tous les niveaux sont les bienvenus !
                  </p>
                </div>
                <button className="w-full py-4 bg-white text-primary font-black rounded-xl hover:bg-slate-50 transition-colors shadow-lg shadow-black/10">
                  Proposer un talk
                </button>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 space-y-6 shadow-sm">
              <div className="space-y-2">
                <h4 className="text-xl font-black text-slate-900 dark:text-white">Newsletter</h4>
                <p className="text-sm text-slate-500">
                  Recevez les rappels et les comptes-rendus de nos événements.
                </p>
              </div>
              <div className="space-y-3">
                <input
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm px-4 py-4 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all dark:text-white"
                  placeholder="votre@email.com"
                  type="email"
                />
                <button className="w-full py-4 bg-slate-900 dark:bg-primary text-white rounded-xl font-black text-sm hover:opacity-90 transition-all shadow-lg">
                  S&apos;abonner
                </button>
              </div>
            </div>
          </aside>
        </div>

        {/* Gallery */}
        <section className="space-y-10 pt-10 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-3xl font-black text-slate-900 dark:text-white">En images</h3>
              <p className="text-slate-500 text-sm mt-1">Souvenirs de nos moments forts</p>
            </div>
            <Link
              href="/ressources"
              className="group flex items-center gap-2 bg-primary/10 text-primary px-6 py-3 rounded-xl font-black text-sm hover:bg-primary hover:text-white transition-all"
            >
              Voir la galerie
              <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">arrow_right_alt</span>
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-[4/3] rounded-2xl overflow-hidden bg-slate-200 shadow-md hover:shadow-xl transition-shadow cursor-pointer group/img">
                <div className="size-full bg-slate-300 dark:bg-slate-700 flex items-center justify-center">
                   <span className="material-symbols-outlined text-slate-400 group-hover/img:scale-110 transition-transform">image</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Meetup Details Modal */}
      {selectedEvent && (
        <MeetupModal 
          meetup={selectedEvent} 
          onClose={() => setSelectedEvent(null)}
          onAddCalendar={(e) => addToCalendar(e, selectedEvent)}
        />
      )}
    </div>
  )
}

function MeetupCard({
  meetup,
  mode,
  onOpenDetails,
  onAddCalendar
}: {
  meetup: Meetup
  mode: 'list' | 'grid'
  onOpenDetails: () => void
  onAddCalendar: (e: React.MouseEvent) => void
}) {
  const { day, month, type, typeColor, typeIcon, title, description, time, location } = meetup

  if (mode === 'grid') {
    return (
      <div 
        onClick={onOpenDetails}
        className="group flex flex-col p-8 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 h-full cursor-pointer"
      >
        <div className="flex items-start justify-between mb-6">
          <div className="flex flex-col items-center justify-center size-16 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-700 text-slate-900 dark:text-white shrink-0 shadow-sm group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-500">
            <span className="text-2xl font-black leading-none">{day}</span>
            <span className="text-[10px] font-black uppercase tracking-widest mt-1 opacity-60">{month}</span>
          </div>
          <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full ${typeColor} text-[10px] font-black uppercase tracking-widest`}>
            <span className="material-symbols-outlined text-base">{typeIcon}</span> {type}
          </div>
        </div>
        
        <div className="flex-1 flex flex-col gap-3">
          <h4 className="text-xl font-black text-slate-900 dark:text-white group-hover:text-primary transition-colors leading-tight">{title}</h4>
          <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed line-clamp-3">{description}</p>
        </div>

        <div className="mt-8 space-y-4 pt-6 border-t border-slate-100 dark:border-slate-700">
          <div className="space-y-2">
            <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400 text-xs font-medium">
              <span className="material-symbols-outlined text-lg text-primary opacity-60">schedule</span> 
              {time}
            </div>
            <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400 text-xs font-medium">
              <span className="material-symbols-outlined text-lg text-primary opacity-60">location_on</span> 
              {location}
            </div>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={(e) => { e.stopPropagation(); onOpenDetails() }}
              className="flex-1 py-3 rounded-xl bg-slate-900 dark:bg-primary text-white text-xs font-black uppercase tracking-widest hover:scale-[1.02] active:scale-[0.98] transition-all shadow-md"
            >
              Détails & Réservation
            </button>
            <button 
              onClick={onAddCalendar}
              className="size-11 flex items-center justify-center rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-400 hover:text-primary transition-colors border border-slate-100 dark:border-slate-700"
              title="Ajouter au calendrier"
            >
              <span className="material-symbols-outlined text-lg">calendar_add_on</span>
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div 
      onClick={onOpenDetails}
      className="group flex flex-col sm:flex-row gap-8 p-8 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 cursor-pointer"
    >
      <div className="flex flex-col items-center justify-center size-20 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-700 text-slate-900 dark:text-white shrink-0 shadow-sm group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-500">
        <span className="text-3xl font-black leading-none">{day}</span>
        <span className="text-xs font-black uppercase tracking-widest mt-1 opacity-60">{month}</span>
      </div>
      <div className="flex-1 flex flex-col gap-3">
        <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${typeColor} text-[10px] font-black uppercase tracking-widest w-fit`}>
          <span className="material-symbols-outlined text-base">{typeIcon}</span> {type}
        </div>
        <div className="space-y-2">
          <h4 className="text-2xl font-black text-slate-900 dark:text-white group-hover:text-primary transition-colors leading-tight">{title}</h4>
          <p className="text-slate-500 dark:text-slate-400 text-base leading-relaxed line-clamp-2">{description}</p>
        </div>
        <div className="flex flex-wrap gap-x-8 gap-y-2 pt-2">
          <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-xs font-medium">
            <span className="material-symbols-outlined text-lg text-primary opacity-60">schedule</span> 
            {time}
          </div>
          <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-xs font-medium">
            <span className="material-symbols-outlined text-lg text-primary opacity-60">location_on</span> 
            {location}
          </div>
        </div>
      </div>
      <div className="flex sm:flex-col items-stretch justify-center gap-3 shrink-0 sm:pl-8 sm:border-l border-slate-100 dark:border-slate-700">
        <button 
          className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-slate-900 dark:bg-primary text-white text-xs font-black uppercase tracking-widest hover:scale-[1.02] active:scale-[0.98] transition-all shadow-md"
        >
          Détails
        </button>
        <button 
          onClick={onAddCalendar}
          className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-400 hover:text-primary transition-all border border-slate-100 dark:border-slate-700"
        >
          <span className="material-symbols-outlined text-lg">calendar_add_on</span>
          Agenda
        </button>
      </div>
    </div>
  )
}

function MeetupModal({
  meetup,
  onClose,
  onAddCalendar
}: {
  meetup: Meetup
  onClose: () => void
  onAddCalendar: (e: React.MouseEvent) => void
}) {
  const [reserved, setReserved] = useState(false)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative w-full max-w-3xl bg-white dark:bg-slate-900 rounded-[40px] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        {/* Header/Banner */}
        <div className="h-48 bg-gradient-to-br from-primary to-slate-900 relative">
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 size-12 rounded-full bg-white/10 backdrop-blur-md text-white flex items-center justify-center hover:bg-white/20 transition-all border border-white/10"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
          <div className="absolute bottom-8 left-8 flex items-center gap-4">
             <div className="size-16 rounded-2xl bg-white/10 backdrop-blur-md flex flex-col items-center justify-center text-white border border-white/20 shadow-xl">
                <span className="text-2xl font-black leading-none">{meetup.day}</span>
                <span className="text-[10px] font-black uppercase tracking-widest mt-1 opacity-80">{meetup.month}</span>
             </div>
             <div className="space-y-1">
                <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${meetup.typeColor} text-[10px] font-black uppercase tracking-widest w-fit border border-current/20`}>
                  <span className="material-symbols-outlined text-base">{meetup.typeIcon}</span> {meetup.type}
                </div>
                <h2 className="text-2xl font-black text-white">{meetup.title}</h2>
             </div>
          </div>
        </div>

        <div className="p-8 sm:p-12 space-y-10 max-h-[70vh] overflow-y-auto custom-scrollbar">
          {/* Info Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 py-6 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-4">
              <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined">schedule</span>
              </div>
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Horaire</p>
                <p className="font-bold text-slate-900 dark:text-white">{meetup.time}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="size-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                <span className="material-symbols-outlined">location_on</span>
              </div>
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Lieu</p>
                <p className="font-bold text-slate-900 dark:text-white">{meetup.location}</p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-4">
            <h3 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              À propos de la session
              <div className="h-px flex-1 bg-slate-100 dark:bg-slate-800 ml-4" />
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
              {meetup.longDescription || meetup.description}
            </p>
          </div>

          {/* Speakers */}
          {meetup.speakers && (
            <div className="space-y-4">
               <h3 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
                Hôtes & Speakers
                <div className="h-px flex-1 bg-slate-100 dark:bg-slate-800 ml-4" />
              </h3>
              <div className="flex flex-wrap gap-6">
                {meetup.speakers.map((s, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="size-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-black text-primary text-sm border-2 border-primary/20">
                      {s.avatar}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">{s.name}</p>
                      <p className="text-xs text-slate-500">{s.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Footer / CTA */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-slate-100 dark:border-slate-800">
            <button 
              onClick={() => { setReserved(true); setTimeout(() => setReserved(false), 3000) }}
              className={`flex-1 h-16 rounded-2xl flex items-center justify-center gap-3 text-lg font-black uppercase tracking-widest transition-all shadow-xl ${
                reserved 
                  ? 'bg-emerald-500 text-white shadow-emerald-500/20 scale-[1.02]' 
                  : 'bg-primary text-white shadow-primary/20 hover:scale-[1.02] active:scale-[0.98]'
              }`}
            >
              <span className="material-symbols-outlined">
                {reserved ? 'check_circle' : 'confirmation_number'}
              </span>
              {reserved ? 'Place réservée !' : 'Réserver ma place'}
            </button>
            <button 
              onClick={onAddCalendar}
              className="px-8 h-16 rounded-2xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold border border-slate-200 dark:border-slate-700 hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-primary">calendar_add_on</span>
              Agenda
            </button>
          </div>
          
          <div className="flex items-center justify-center gap-2 text-xs text-slate-400 font-medium">
             <span className="material-symbols-outlined text-sm">info</span>
             {meetup.capacity} places disponibles pour cette session
          </div>
        </div>
      </div>
    </div>
  )
}
