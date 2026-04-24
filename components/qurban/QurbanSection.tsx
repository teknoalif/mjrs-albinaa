"use client";

import React from 'react';
import Image from 'next/image';
import { QURBAN_SAPI, QURBAN_DOMBA, BANK_INFO, QURBAN_CONTACTS } from '@/constants/qurbanData';
import { Phone, CreditCard } from 'lucide-react';

const QurbanSection = () => {
  return (
    <section id="qurban" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12 text-albinaa-green uppercase tracking-tight">
          Program Qurban 1447H
        </h2>
        
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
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

          {/* Sisi Kanan: Daftar Harga 2 Kolom & Pembayaran */}
          <div className="space-y-8">
            <div className="grid sm:grid-cols-2 gap-6">
              {/* Kolom Sapi */}
              <div>
                <h3 className="text-sm font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <div className="w-1.5 h-5 bg-albinaa-gold rounded-full"></div>
                  Sapi (Patungan 1/7)
                </h3>
                <div className="bg-albinaa-light rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
                  {QURBAN_SAPI.map((item, idx) => (
                    <div key={idx} className="p-3 border-b border-gray-200 last:border-0 hover:bg-white transition">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-bold text-albinaa-gold uppercase">TIPE {item.tipe}</span>
                        <span className="text-[9px] text-gray-400">{item.berat}</span>
                      </div>
                      <p className="text-sm font-bold text-albinaa-green mt-1">
                        Rp {item.patungan?.toLocaleString('id-ID')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Kolom Domba */}
              <div>
                <h3 className="text-sm font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <div className="w-1.5 h-5 bg-orange-400 rounded-full"></div>
                  Domba (Per Ekor)
                </h3>
                <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
                  {QURBAN_DOMBA.map((item, idx) => (
                    <div key={idx} className="p-3 border-b border-gray-200 last:border-0 hover:bg-gray-50 transition">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-bold text-gray-500 uppercase">TIPE {item.tipe}</span>
                        <span className="text-[9px] text-gray-400">{item.berat}</span>
                      </div>
                      <p className="text-sm font-bold text-orange-600 mt-1">
                        Rp {item.harga.toLocaleString('id-ID')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* KARTU PEMBAYARAN */}
            <div className="bg-green-800 text-white p-6 rounded-3xl shadow-xl border-b-8 border-yellow-500 relative overflow-hidden group">
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <CreditCard className="text-yellow-400" size={18} />
                  <h4 className="font-bold uppercase tracking-widest text-[10px] text-yellow-400">
                    Informasi Pembayaran
                  </h4>
                </div>
                <p className="text-xs opacity-80 uppercase tracking-widest">{BANK_INFO.bankName}</p>
                <p className="text-2xl font-bold font-mono tracking-wider mb-1">{BANK_INFO.accountNumber}</p>
                <p className="text-xs font-semibold opacity-90 uppercase">a.n {BANK_INFO.accountHolder}</p>
              </div>
            </div>

            {/* KONTAK KONFIRMASI */}
            <div className="grid grid-cols-2 gap-3">
              {QURBAN_CONTACTS.map((contact, idx) => (
                <a 
                  key={idx}
                  href={`https://wa.me/${contact.phone.replace(/[^\d]/g, '')}`}
                  target="_blank"
                  className="flex items-center justify-between bg-white border border-gray-100 p-3 rounded-xl hover:border-green-500 transition group shadow-sm"
                >
                  <div className="flex flex-col">
                    <span className="text-[9px] text-gray-400 font-bold uppercase">Konfirmasi</span>
                    <span className="text-[10px] font-bold text-gray-700 group-hover:text-green-600 truncate">{contact.name}</span>
                  </div>
                  <Phone size={14} className="text-green-500" />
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
