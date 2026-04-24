"use client";

import React from 'react';
import { ExternalLink, Heart } from 'lucide-react';

const VideoPerluasan = () => {
  return (
    <section id="perluasan" className="py-20 bg-albinaa-light">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-albinaa-green uppercase tracking-wider">Update Perluasan Masjid</h2>
          <div className="h-1.5 w-24 bg-albinaa-gold mx-auto mt-4 rounded-full"></div>
          <p className="mt-6 text-gray-700 max-w-2xl mx-auto leading-relaxed text-sm md:text-base">
            Laporan progres pembangunan Masjid Riyadhus Shalihin. Mari terus berkontribusi dalam tahap arsitektur (dinding, lantai, dan mekanikal) melalui link di bawah ini.
          </p>
        </div>

        {/* Video Embed */}
        <div className="relative aspect-video max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-2xl border-8 border-white bg-black mb-12">
          <iframe
            className="absolute inset-0 w-full h-full"
            src="https://www.youtube.com/embed/AG1Tr8ueYMk"
            title="Update Perluasan Masjid Al Binaa"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
        
        {/* SECTION TOMBOL - HIJAU SOLID & WHATSAPP UST. GISTNIE */}
        <div className="flex flex-col items-center gap-6">
          <div className="flex flex-wrap justify-center gap-4">
            {/* Tombol Utama: Portal Resmi */}
            <a 
              href="https://masjid.albinaa.sch.id/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 bg-[#006837] hover:bg-[#004d29] text-white px-10 py-4 rounded-full font-bold shadow-xl transition-all transform hover:-translate-y-1 text-sm md:text-base border-none"
            >
              Info Donasi Perluasan <ExternalLink size={18} />
            </a>
            
            {/* Tombol Sekunder: WhatsApp Ust. Gistnie */}
            <a 
              href="https://wa.me/6289630411853?text=Assalamualaikum%20Ust.%20Gistnie%2C%20saya%20ingin%20mengirimkan%20bukti%20wakaf%20untuk%20perluasan%20Masjid%20Al%20Binaa." 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 bg-white border-2 border-[#c6a355] text-[#006837] px-10 py-4 rounded-full font-bold hover:bg-[#c6a355] hover:text-white transition-all text-sm md:text-base shadow-sm"
            >
              Kirim Bukti Wakaf <Heart size={18} />
            </a>
          </div>

          <p className="text-xs text-gray-500 font-medium text-center">
            *Klik tombol untuk diarahkan ke portal resmi atau layanan konfirmasi WhatsApp
          </p>
        </div>
      </div>
    </section>
  );
};

export default VideoPerluasan;
