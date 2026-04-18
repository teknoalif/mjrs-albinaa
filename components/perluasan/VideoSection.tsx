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
          <p className="mt-6 text-gray-700 max-w-2xl mx-auto leading-relaxed">
            Laporan progres pembangunan Masjid Riyadhus Shalihin. Mari terus berkontribusi dalam tahap arsitektur (dinding, lantai, dan mekanikal) melalui link di bawah ini.
          </p>
        </div>

        {/* Video Embed */}
        <div className="relative aspect-video max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-2xl border-8 border-white bg-black">
          <iframe
            className="absolute inset-0 w-full h-full"
            src="https://www.youtube.com/embed/AG1Tr8ueYMk"
            title="Update Perluasan Masjid Al Binaa"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
        
        {/* LINK KE SITUS RESMI */}
        <div className="mt-12 flex flex-col items-center gap-6">
          <div className="flex flex-wrap justify-center gap-4">
            <a 
              href="https://masjid.albinaa.sch.id/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-albinaa-green hover:bg-green-900 text-white px-8 py-4 rounded-full font-bold shadow-lg transition transform hover:-translate-y-1"
            >
              Info Donasi Perluasan <ExternalLink size={18} />
            </a>
            
            <button className="flex items-center gap-2 bg-white border-2 border-albinaa-gold text-albinaa-green px-8 py-4 rounded-full font-bold hover:bg-albinaa-gold hover:text-white transition">
              Kirim Bukti Wakaf <Heart size={18} />
            </button>
          </div>
          
          <p className="text-xs text-gray-400 italic">
            *Anda akan diarahkan ke portal resmi masjid.albinaa.sch.id
          </p>
        </div>
      </div>
    </section>
  );
};

export default VideoPerluasan;
