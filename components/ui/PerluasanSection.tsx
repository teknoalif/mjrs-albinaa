import React from 'react';
import Image from 'next/image';
import { Heart, Building2 } from 'lucide-react';

const PerluasanSection = () => {
  return (
    <section className="py-20 bg-albinaa-light">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-6">
            <div className="inline-flex items-center gap-2 bg-albinaa-green text-albinaa-gold px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider">
              <Building2 size={16} />
              Wakaf Jariyah
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-albinaa-green leading-tight">
              Program Perluasan & Renovasi <br /> 
              <span className="text-albinaa-gold font-serif">Masjid Jami Riyadhus Shalihin</span>
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed">
              Bergabunglah dalam proyek mulia perluasan rumah Allah. Setiap bata yang Anda wakafkan akan menjadi saksi kebaikan dan mengalirkan pahala yang tiada terputus.
            </p>
            <div className="pt-4 flex flex-wrap gap-4">
              <button className="bg-albinaa-gold hover:bg-yellow-600 text-albinaa-green px-8 py-4 rounded-full font-bold shadow-lg transition transform hover:-translate-y-1">
                Kirim Donasi Sekarang
              </button>
              <button className="border-2 border-albinaa-green text-albinaa-green hover:bg-albinaa-green hover:text-white px-8 py-4 rounded-full font-bold transition">
                Proposal Perluasan
              </button>
            </div>
          </div>
          
          <div className="flex-1 w-full">
            {/* Asumsi filenya: flyer-perluasan.jpeg */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl group border-8 border-white">
              <Image 
                src="/images/flyer-perluasan.jpeg" // Pastikan nama file sesuai
                alt="Flyer Perluasan Masjid"
                width={600}
                height={600}
                className="w-full h-auto transform transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-albinaa-green/40 to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PerluasanSection; 
