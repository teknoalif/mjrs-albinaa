"use client";

import React from 'react';
import Image from 'next/image';
import QurbanSection from '@/components/qurban/QurbanSection';
import VideoPerluasan from '@/components/perluasan/VideoSection';
import { RIWAYAT_KAJIAN, AGENDA_RABU_RUTIN } from '@/constants/agendaData';
import { History, CalendarCheck, MapPin } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen bg-albinaa-light">
      {/* --- NAVBAR --- */}
      <nav className="bg-white shadow-sm sticky top-0 z-50 border-b-4 border-albinaa-gold">
        <div className="max-w-6xl mx-auto px-6 py-3 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Image 
              src="/images/logo-dkm.jpeg" // Sesuai nama file Bapak
              alt="Logo DKM Riyadhus Shalihin" 
              width={50} 
              height={50} 
              className="object-contain"
            />
            <div>
              <h1 className="text-albinaa-green font-bold text-sm md:text-lg leading-tight">
                Masjid Jami' Riyadhus Shalihin Al Binaa IBS
              </h1>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">Dewan Kemakmuran Masjid</p>
            </div>
          </div>
          <div className="hidden md:flex gap-6 text-sm font-bold text-albinaa-green uppercase">
            <a href="#qurban" className="hover:text-albinaa-gold transition">Program Qurban</a>
            <a href="#perluasan" className="hover:text-albinaa-gold transition">Perluasan Masjid</a>
            <a href="#kajian" className="hover:text-albinaa-gold transition">Kajian Ilmiah</a>
          </div>
        </div>
      </nav>

      {/* Konten Utama */}
      <div className="space-y-4">
        <section id="qurban">
          <QurbanSection />
        </section>

        <section id="perluasan">
          <VideoPerluasan />
        </section>

        <section id="kajian" className="py-20 px-6 max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-10 border-b-2 border-albinaa-gold pb-4">
            <CalendarCheck className="text-albinaa-green" size={32} />
            <h2 className="text-3xl font-bold text-albinaa-green uppercase tracking-tighter">Kegiatan & Kajian</h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Jadwal Terdekat */}
            <div className="lg:col-span-1">
              <h3 className="font-bold text-xl mb-6 text-gray-800 flex items-center gap-2">
                <div className="w-2 h-6 bg-albinaa-gold rounded-full"></div>
                Jadwal Terdekat
              </h3>
              <div className="bg-white p-6 rounded-2xl shadow-md border-t-4 border-albinaa-green">
                <span className="text-[10px] font-bold bg-green-100 text-green-700 px-3 py-1 rounded-full uppercase">Setiap Pekan</span>
                <h4 className="text-xl font-bold mt-4 text-albinaa-green leading-tight">{AGENDA_RABU_RUTIN.kegiatan}</h4>
                <p className="text-gray-600 mt-2 text-sm">{AGENDA_RABU_RUTIN.hari}, {AGENDA_RABU_RUTIN.waktu}</p>
                <div className="mt-4 pt-4 border-t border-dashed border-gray-200">
                  <p className="text-[10px] text-gray-400 uppercase font-bold">Pemateri:</p>
                  <p className="font-semibold text-gray-700">{AGENDA_RABU_RUTIN.pemateri}</p>
                </div>
              </div>
            </div>

            {/* Riwayat Kajian */}
            <div className="lg:col-span-2">
              <h3 className="font-bold text-xl mb-6 text-gray-800 flex items-center gap-2">
                <History className="text-gray-400" size={24} />
                Riwayat Kegiatan
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {RIWAYAT_KAJIAN.map((kajian, idx) => (
                  <div key={idx} className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition border border-gray-100">
                    <div className="relative aspect-square overflow-hidden bg-gray-50">
                      <Image 
                        src={kajian.image} 
                        alt={kajian.title}
                        fill
                        className="object-cover group-hover:scale-105 transition duration-500"
                      />
                    </div>
                    <div className="p-4">
                      <p className="text-[10px] font-bold text-albinaa-gold uppercase mb-1">{kajian.date}</p>
                      <h5 className="font-bold text-albinaa-green text-sm line-clamp-1">{kajian.title}</h5>
                      <p className="text-[11px] text-gray-500 mt-1 line-clamp-2 leading-relaxed">{kajian.materi}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* FOOTER */}
      <footer className="bg-albinaa-green text-white py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <Image 
            src="/images/logo-dkm.jpeg" 
            alt="Logo Footer" 
            width={70} 
            height={70} 
            className="mx-auto mb-6 brightness-0 invert opacity-80" 
          />
          <p className="font-bold text-xl text-albinaa-gold tracking-widest uppercase">Masjid Jami Riyadhus Shalihin</p>
          <p className="text-sm opacity-60 mb-8 flex justify-center items-center gap-2 font-medium">
            <MapPin size={14} className="text-albinaa-gold" /> Pondok Pesantren Al Binaa, Pebayuran, Bekasi
          </p>
          <div className="h-px w-20 bg-albinaa-gold/30 mx-auto mb-8"></div>
          <div className="text-[10px] opacity-40 uppercase tracking-[0.2em] font-bold">
            © 2026 Developed by Kak Alif Guru Matematika
          </div>
        </div>
      </footer>
    </main>
  );
}
