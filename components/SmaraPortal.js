'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Gamepad2, Coffee } from 'lucide-react';
import SmaraLogo from '@/components/SmaraLogo';

function getWibOpenStatus() {
  const now = new Date();
  const wib = new Date(now.getTime() + 7 * 60 * 60 * 1000);
  const hour = wib.getUTCHours();
  return hour >= 18 || hour < 2;
}

export default function SmaraPortal() {
  const [isOpenNow, setIsOpenNow] = useState(true);

  useEffect(() => {
    setIsOpenNow(getWibOpenStatus());
  }, []);

  return (
    <div className="min-h-screen smara-bg text-white flex flex-col items-center justify-center p-4 sm:p-6 relative overflow-hidden">
      {/* Cahaya ambient halus */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[500px] h-[300px] rounded-full bg-sky-400/15 blur-[100px]" />
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-amber-400/10 blur-[110px]" />
      </div>

      <main className="relative z-10 w-full max-w-xl mx-auto flex flex-col items-center text-center space-y-6 sm:space-y-8 smara-animate">
        {/* Header Logo & Status */}
        <div className="flex flex-col items-center space-y-3">
          <SmaraLogo size="lg" />
          <div className="space-y-1">
            <h1 className="font-serif text-3xl sm:text-4xl font-black tracking-[0.06em] text-white">
              SMARA <span className="text-sky-300">KOPI</span>
            </h1>
            <p
              className="text-xs sm:text-sm italic text-sky-100/80"
              style={{ fontFamily: 'var(--font-poppins), sans-serif' }}
            >
              Selalu ada kopi, dan cerita hangat di sini
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/8 border border-white/15 text-[11px] font-medium text-sky-100/90 backdrop-blur-md">
            <span
              className={`w-2 h-2 rounded-full ${
                isOpenNow ? 'bg-emerald-400 animate-pulse' : 'bg-amber-300'
              }`}
            />
            {isOpenNow ? 'Sedang Buka • 18.00 – 02.00 WIB' : 'Buka Setiap Hari • 18.00 – 02.00 WIB'}
          </span>
        </div>

        {/* 2 Kartu Pilihan Utama (Minimalis & Bersih) */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Kartu 1: SMARA PLAY */}
          <Link
            href="/play"
            className="smara-glass hover:border-amber-300/65 hover:-translate-y-1 active:scale-[0.98] rounded-3xl p-6 sm:p-8 flex flex-col items-center justify-center gap-3.5 sm:gap-4 transition-all duration-300 group shadow-[0_14px_40px_rgba(2,10,24,0.45)]"
          >
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-sky-400/25 to-amber-400/25 border border-sky-300/40 flex items-center justify-center group-hover:scale-110 transition">
              <Gamepad2 className="w-7 h-7 sm:w-8 sm:h-8 text-amber-300" />
            </div>
            <h2 className="text-xl font-extrabold text-white tracking-wide">
              SMARA <span className="text-sky-300">PLAY</span>
            </h2>
          </Link>

          {/* Kartu 2: Landing Page */}
          <Link
            href="/info"
            className="smara-glass hover:border-sky-300/65 hover:-translate-y-1 active:scale-[0.98] rounded-3xl p-6 sm:p-8 flex flex-col items-center justify-center gap-3.5 sm:gap-4 transition-all duration-300 group shadow-[0_14px_40px_rgba(2,10,24,0.45)]"
          >
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-sky-400/20 border border-sky-300/35 flex items-center justify-center group-hover:scale-110 transition">
              <Coffee className="w-7 h-7 sm:w-8 sm:h-8 text-sky-300" />
            </div>
            <h2 className="text-xl font-extrabold text-white tracking-wide">
              Landing <span className="text-amber-300">Page</span>
            </h2>
          </Link>
        </div>
      </main>
    </div>
  );
}
