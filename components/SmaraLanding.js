'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  MapPin,
  Clock,
  ExternalLink,
  X,
  BookOpen,
  Share2,
  Sparkles,
  ZoomIn,
  ZoomOut,
  ArrowLeft,
  Navigation,
  Download,
} from 'lucide-react';
import SmaraLogo from '@/components/SmaraLogo';
import menuSmaraImg from '@/assets/menu-smara.jpg';

const MAPS_URL =
  'https://www.google.com/maps/dir//SMARA+KOPI+Binjai,+Jl.+Jendral+Sudirman+No.306,+Pekan+Binjai,+Kec.+Binjai+Kota,+Kota+Binjai,+Sumatera+Utara+20719/@3.6223245,98.5012039,13z/data=!4m8!4m7!1m0!1m5!1m1!1s0x3031294f3b287469:0xe43bd0dede15e9e2!2m2!1d98.4905538!2d3.6088476?hl=id-ID&entry=ttu&g_ep=EgoyMDI2MTIwMS4wIKXMDSoASAFQAw%3D%3D';
const IG_URL = 'https://www.instagram.com/smarakopi/';
const TIKTOK_URL = 'https://www.tiktok.com/@smarakopi';

// Posisi bintang 4-sudut untuk nuansa malam hangat sesuai desain
const STARS = [
  { top: '7%', left: '6%', size: 16, delay: '0s' },
  { top: '4%', left: '19%', size: 22, delay: '0.7s' },
  { top: '12%', left: '13%', size: 13, delay: '1.4s' },
  { top: '19%', left: '5%', size: 18, delay: '2.1s' },
  { top: '24%', left: '9%', size: 11, delay: '0.4s' },
  { top: '6%', right: '18%', size: 22, delay: '0.9s' },
  { top: '10%', right: '9%', size: 14, delay: '1.8s' },
  { top: '15%', right: '4%', size: 19, delay: '0.3s' },
  { top: '21%', right: '11%', size: 12, delay: '2.4s' },
  { top: '27%', right: '5%', size: 17, delay: '1.1s' },
];

function FourPointStar({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z"
        fill="#FEF08A"
      />
    </svg>
  );
}

function CrescentMoon() {
  return (
    <div className="relative flex items-center justify-center smara-moon-float select-none" aria-hidden="true">
      <div className="absolute w-24 h-24 rounded-full bg-amber-400/20 blur-2xl" />
      <svg
        width="76"
        height="76"
        viewBox="0 0 100 100"
        fill="none"
        className="drop-shadow-[0_0_20px_rgba(251,191,36,0.45)]"
      >
        <defs>
          <linearGradient id="smaraMoonGrad" x1="20" y1="10" x2="80" y2="90" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="55%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
        </defs>
        <path
          d="M58 10C35.9 10 18 27.9 18 50C18 72.1 35.9 90 58 90C69.2 90 79.3 85.4 86.5 78C71.5 80.5 56 71.5 51.2 56.2C46.3 40.7 54.4 24 69.5 17.5C65.9 12.8 62.1 10 58 10Z"
          fill="url(#smaraMoonGrad)"
        />
        {/* Percikan debu bintang di ujung bulan */}
        <circle cx="84" cy="75" r="2" fill="#FEF9C3" opacity="0.9" />
        <circle cx="76" cy="83" r="1.4" fill="#FDE68A" opacity="0.7" />
        <circle cx="67" cy="87" r="1.2" fill="#FEF08A" opacity="0.6" />
        <circle cx="71" cy="79" r="1" fill="#FFFFFF" opacity="0.75" />
      </svg>
    </div>
  );
}

function InstagramIcon() {
  return (
    <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-amber-400 via-pink-500 to-purple-600 flex items-center justify-center shadow-lg shrink-0">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    </div>
  );
}

function TikTokIcon() {
  return (
    <div className="w-11 h-11 rounded-2xl bg-[#040914] border border-white/20 flex items-center justify-center shadow-lg shrink-0">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path
          d="M16.5 3C16.9 5.3 18.6 7.1 21 7.5V10.6C19.2 10.6 17.5 10 16.2 9V15.4C16.2 19 13.3 21.8 9.7 21.8C6.1 21.8 3.2 18.9 3.2 15.3C3.2 11.7 6.1 8.8 9.7 8.8C10.1 8.8 10.5 8.8 10.9 8.9V12.2C10.5 12 10.1 11.9 9.7 11.9C7.8 11.9 6.3 13.4 6.3 15.3C6.3 17.2 7.8 18.7 9.7 18.7C11.7 18.7 13.1 17.3 13.1 15.1V3H16.5Z"
          fill="#ffffff"
        />
      </svg>
    </div>
  );
}

function getWibOpenStatus() {
  const now = new Date();
  const wib = new Date(now.getTime() + 7 * 60 * 60 * 1000);
  const hour = wib.getUTCHours();
  // Buka 18.00 - 02.00 WIB
  const isOpen = hour >= 18 || hour < 2;
  return isOpen;
}

export default function SmaraLanding() {
  const [activeModal, setActiveModal] = useState(null); // null | 'menu' | 'location' | 'social'
  const [menuZoomed, setMenuZoomed] = useState(false);
  const [isOpenNow, setIsOpenNow] = useState(true);

  useEffect(() => {
    setIsOpenNow(getWibOpenStatus());
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveModal(null);
        setMenuZoomed(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const closeModal = () => {
    setActiveModal(null);
    setMenuZoomed(false);
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-b from-[#0b2756] via-[#0a224b] to-[#061634] text-white flex flex-col justify-between">
      {/* Cahaya ambient halus */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[540px] h-[340px] rounded-full bg-sky-400/12 blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-blue-500/12 blur-[110px]" />
        <div className="absolute bottom-10 right-0 w-80 h-80 rounded-full bg-amber-400/8 blur-[110px]" />

        {/* Bintang-bintang berkelip di langit malam */}
        {STARS.map((s, idx) => (
          <div
            key={idx}
            className="absolute smara-twinkle drop-shadow-[0_0_8px_rgba(254,240,138,0.65)]"
            style={{
              top: s.top,
              left: s.left,
              right: s.right,
              animationDelay: s.delay,
            }}
          >
            <FourPointStar size={s.size} />
          </div>
        ))}
      </div>

      {/* Header Logo & Tombol Kembali */}
      <header className="relative z-10 w-full max-w-4xl mx-auto px-5 pt-5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold text-sky-100 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Beranda</span>
          </Link>
          <SmaraLogo size="sm" />
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/8 border border-white/15 text-[11px] font-medium text-sky-100/90 backdrop-blur-md whitespace-nowrap shrink-0">
          <span className={`w-2 h-2 rounded-full ${isOpenNow ? 'bg-emerald-400 animate-pulse' : 'bg-amber-300'}`} />
          {isOpenNow ? 'Buka • 18.00 – 02.00' : 'Buka Pukul 18.00 WIB'}
        </span>
      </header>

      {/* Konten Utama Landing Page Full (sesuai desain PDF) */}
      <main className="relative z-10 w-full max-w-2xl mx-auto px-5 py-10 flex flex-col items-center text-center smara-animate">
        <CrescentMoon />

        <h1 className="font-serif text-6xl sm:text-7xl font-black tracking-[0.06em] text-white mt-4 drop-shadow-[0_4px_24px_rgba(255,255,255,0.18)]">
          SMARA
        </h1>

        <p
          className="mt-3 text-sm sm:text-base italic text-sky-100/90 tracking-wide"
          style={{ fontFamily: 'var(--font-poppins), sans-serif' }}
        >
          Selalu ada kopi, dan cerita hangat di sini
        </p>

        {/* 3 Tombol Utama: Menu, Location, Social Media */}
        <div className="w-full max-w-xl grid grid-cols-1 sm:grid-cols-3 gap-3.5 mt-10">
          <button
            type="button"
            onClick={() => setActiveModal('menu')}
            className="group px-5 py-3.5 rounded-full bg-[#091f46]/80 hover:bg-white/15 border-2 border-white/80 hover:border-sky-300 text-white font-serif font-bold text-base tracking-wide shadow-[0_8px_24px_rgba(2,10,24,0.35)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
          >
            <BookOpen className="w-4 h-4 text-sky-300 group-hover:scale-110 transition" />
            Menu
          </button>

          <button
            type="button"
            onClick={() => setActiveModal('location')}
            className="group px-5 py-3.5 rounded-full bg-[#091f46]/80 hover:bg-white/15 border-2 border-white/80 hover:border-sky-300 text-white font-serif font-bold text-base tracking-wide shadow-[0_8px_24px_rgba(2,10,24,0.35)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
          >
            <MapPin className="w-4 h-4 text-amber-300 group-hover:scale-110 transition" />
            Location
          </button>

          <button
            type="button"
            onClick={() => setActiveModal('social')}
            className="group px-5 py-3.5 rounded-full bg-[#091f46]/80 hover:bg-white/15 border-2 border-white/80 hover:border-sky-300 text-white font-serif font-bold text-base tracking-wide shadow-[0_8px_24px_rgba(2,10,24,0.35)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
          >
            <Share2 className="w-4 h-4 text-sky-300 group-hover:scale-110 transition" />
            Social Media
          </button>
        </div>
      </main>

      {/* Footer Singkat */}
      <footer className="relative z-10 pb-6 px-5 text-center">
        <p className="text-[11px] text-sky-200/60">
          Jl. Jendral Sudirman No. 306, Pekan Binjai • Kota Binjai
        </p>
      </footer>

      {/* ==================== MODAL OVERLAY: MENU ==================== */}
      {activeModal === 'menu' && (
        <div
          onClick={closeModal}
          className="fixed inset-0 z-50 bg-[#041226]/78 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 smara-overlay overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full ${
              menuZoomed ? 'max-w-5xl' : 'max-w-3xl'
            } smara-glass rounded-3xl p-3 sm:p-4 space-y-3 border-sky-300/40 shadow-2xl smara-animate transition-all duration-300 my-auto`}
          >
            <div className="flex items-center justify-between gap-2 px-1">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-sky-300" />
                <h3 className="font-serif text-lg sm:text-xl font-bold text-white">
                  Menu SMARA KOPI
                </h3>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setMenuZoomed((z) => !z)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-sky-100 transition cursor-pointer"
                >
                  {menuZoomed ? (
                    <>
                      <ZoomOut className="w-3.5 h-3.5" /> Kecilkan
                    </>
                  ) : (
                    <>
                      <ZoomIn className="w-3.5 h-3.5" /> Perbesar
                    </>
                  )}
                </button>
                <a
                  href={menuSmaraImg.src}
                  download="Menu-SMARA-KOPI.jpg"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-400/20 hover:bg-sky-400/30 border border-sky-300/35 text-xs font-semibold text-sky-100 transition"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Simpan</span>
                </a>
                <button
                  type="button"
                  onClick={closeModal}
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-sky-100 transition cursor-pointer"
                  aria-label="Tutup Menu"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="rounded-2xl overflow-auto max-h-[75vh] bg-white shadow-xl border border-white/20">
              <Image
                src={menuSmaraImg}
                alt="Daftar Menu SMARA KOPI"
                placeholder="blur"
                priority
                className={`${
                  menuZoomed ? 'min-w-[680px] sm:min-w-0 w-full' : 'w-full'
                } h-auto block select-none`}
              />
            </div>

            <p className="text-[11px] text-center text-sky-200/75 pb-0.5">
              Tap di luar kartu atau tekan tombol tutup untuk kembali
            </p>
          </div>
        </div>
      )}

      {/* ==================== MODAL OVERLAY: LOCATION ==================== */}
      {activeModal === 'location' && (
        <div
          onClick={closeModal}
          className="fixed inset-0 z-50 bg-[#041226]/78 backdrop-blur-md flex items-center justify-center p-4 smara-overlay"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md space-y-4 smara-animate"
          >
            {/* Kartu Lokasi Bergaya Maps Card sesuai desain */}
            <div className="bg-white text-slate-800 rounded-3xl p-6 shadow-2xl relative space-y-4">
              <button
                type="button"
                onClick={closeModal}
                className="absolute top-4 right-4 p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition cursor-pointer"
                aria-label="Tutup Lokasi"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="pr-8">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div>
                    <h3 className="text-xl font-extrabold text-slate-900 leading-tight">
                      SMARA KOPI Binjai
                    </h3>
                    <p className="text-xs font-medium text-slate-500">Kafe • Tempat Nongkrong</p>
                  </div>
                </div>
              </div>

              <div className="h-px bg-slate-200" />

              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                  <p className="text-slate-700 leading-relaxed text-xs sm:text-sm">
                    <strong className="text-slate-900">Alamat:</strong> Jl. Jendral Sudirman No.306,
                    Pekan Binjai, Kec. Binjai Kota, Kota Binjai, Sumatera Utara 20719
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-sky-600 shrink-0" />
                  <p className="text-xs sm:text-sm text-slate-700 flex items-center gap-2 flex-wrap">
                    <strong className="text-slate-900">Jam:</strong>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                        isOpenNow
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-rose-100 text-rose-700'
                      }`}
                    >
                      {isOpenNow ? 'Sedang Buka' : 'Tutup'}
                    </span>
                    <span>Setiap Hari • 18.00 – 02.00 WIB</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Tombol CTA: langsung ke rute Google Maps ("Go to SMARA") */}
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-6 rounded-full bg-[#091f46]/95 hover:bg-sky-400 hover:text-[#041226] border-2 border-white text-white font-serif font-bold text-base tracking-wide shadow-xl flex items-center justify-center gap-2 transition-all duration-300"
            >
              <Navigation className="w-4 h-4" />
              Go to SMARA
            </a>
          </div>
        </div>
      )}

      {/* ==================== MODAL OVERLAY: SOCIAL MEDIA ==================== */}
      {activeModal === 'social' && (
        <div
          onClick={closeModal}
          className="fixed inset-0 z-50 bg-[#041226]/78 backdrop-blur-md flex items-center justify-center p-4 smara-overlay"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm text-center space-y-4 smara-animate"
          >
            <div className="flex items-center justify-between px-1">
              <div className="w-8" />
              <h3 className="font-serif text-3xl font-extrabold text-white tracking-wide">
                Social Media
              </h3>
              <button
                type="button"
                onClick={closeModal}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-sky-100 transition cursor-pointer"
                aria-label="Tutup Social Media"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="smara-glass rounded-3xl p-5 border-2 border-white/75 space-y-3 shadow-2xl">
              <a
                href={IG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-2xl bg-white/5 hover:bg-white/15 border border-white/15 hover:border-pink-300/60 flex items-center justify-between gap-3 transition group"
              >
                <div className="flex items-center gap-3.5">
                  <InstagramIcon />
                  <div className="text-left">
                    <p className="text-[11px] uppercase tracking-wider text-sky-200/75 font-semibold">
                      Instagram
                    </p>
                    <p className="font-serif text-lg font-bold text-white">@smarakopi</p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-sky-200/70 group-hover:text-white group-hover:translate-x-0.5 transition" />
              </a>

              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-2xl bg-white/5 hover:bg-white/15 border border-white/15 hover:border-sky-300/60 flex items-center justify-between gap-3 transition group"
              >
                <div className="flex items-center gap-3.5">
                  <TikTokIcon />
                  <div className="text-left">
                    <p className="text-[11px] uppercase tracking-wider text-sky-200/75 font-semibold">
                      TikTok
                    </p>
                    <p className="font-serif text-lg font-bold text-white">@smarakopi</p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-sky-200/70 group-hover:text-white group-hover:translate-x-0.5 transition" />
              </a>
            </div>

            <p className="text-xs text-sky-200/75 flex items-center justify-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" /> Tag cerita hangatmu di SMARA KOPI!
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
