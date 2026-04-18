"use client";

import React from 'react';
import Image from 'next/image';
import { QURBAN_SAPI, BANK_INFO, QURBAN_CONTACTS } from '@/constants/qurbanData';
import { Phone, CreditCard } from 'lucide-react';

const QurbanSection = () => {
  return (
    <section id="qurban" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12 text-albinaa-green uppercase tracking-tight">
          Program Qurban 1447H
        </h2>
        
        <div className="grid md:grid-cols-2 gap-12 items-start mb-16">
          {/* Sisi Kiri: Flyer */}
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-gray-100 aspect-[3/4.2]">
            <Image 
              src="/images/flyer-qurban-1447h.jpeg" 
              alt="Flyer Qurban 1447H Al Binaa"
              fill
              priority
              className="object-contain bg-gray-50"
            />
          </div>

          {/* Sisi Rincian Harga & Pembayaran */}
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <div className="w-1.5 h-6 bg-albinaa-gold rounded-full"></div>
                Daftar Harga Hewan Qurban
              </h3>
              <div className="bg-albinaa-light rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
                {QURBAN_SAPI.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center p-5 border-b border-gray-200 last:border-0 hover:bg-white transition">
                    <div>
                      <span className="text-xs font-bold text-albinaa-gold uppercase tracking-widest">TIPE {item.tipe}</span>
                      <p className="text-gray-500 text-xs">{item.berat}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-albinaa-green font-mono">
                        Rp {item.harga.toLocaleString('id-ID')}
                      </p>
                      <p className="text-[10px] text-gray-400 italic">
                        Patungan 1/7: Rp {item.patungan?.toLocaleString('id-ID')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* KARTU PEMBAYARAN (Satu kartu yang solid) */}
            <div className="bg-green-800 text-white p-8 rounded-3xl shadow-xl border-b-8 border-yellow-500 relative overflow-hidden group">
              {/* Dekorasi Ikon di Background */}
              <div className="absolute -right-6 -bottom-6 opacity-10 group-hover:scale-110 transition duration-500">
                <CreditCard size={120} />
              </div>

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-yellow-500 p-2 rounded-lg">
                    <CreditCard className="text-green-900" size={20} />
                  </div>
                  <h4 className="font-bold uppercase tracking-[0.2em] text-xs text-yellow-400">
                    Informasi Pembayaran
                  </h4>
                </div>
                
                <div className="space-y-2">
                  <p className="text-sm font-bold opacity-80 uppercase tracking-widest">
                    {BANK_INFO.bankName}
                  </p>
                  <p className="text-3xl md:text-4xl font-bold font-mono tracking-wider text-white">
                    {BANK_INFO.accountNumber}
                  </p>
                  <div className="h-px w-12 bg-yellow-500/50 my-3"></div>
                  <p className="text-sm font-semibold opacity-90 uppercase tracking-wide">
                    a.n {BANK_INFO.accountHolder}
                  </p>
                </div>
              </div>
            </div>

            {/* TOMBOL KONTAK WHATSAPP */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {QURBAN_CONTACTS.map((contact, idx) => (
                <a 
                  key={idx}
                  href={`https://wa.me/${contact.phone.replace(/[^\d]/g, '')}`}
                  target="_blank"
                  className="flex items-center justify-between bg-white border-2 border-gray-100 hover:border-green-500 p-4 rounded-2xl transition group shadow-sm"
                >
                  <div className="flex flex-col">
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Konfirmasi</span>
                    <span className="text-xs font-bold text-gray-700 group-hover:text-green-600 transition truncate">
                      {contact.name}
                    </span>
                  </div>
                  <div className="bg-green-500 text-white p-2.5 rounded-xl group-hover:scale-110 transition shadow-lg shadow-green-100">
                    <Phone size={16} />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QurbanSection;
