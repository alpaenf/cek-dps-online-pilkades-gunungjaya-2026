import React, { useState, useEffect } from 'react';
import { Megaphone, CheckCircle2, AlertCircle, X, ShieldAlert, Sparkles, ArrowRight } from 'lucide-react';
import { PilkadesConfig, getPhaseInfo } from '../types/pilkades';
import { DEFAULT_MASCOT_GLAWU } from '../data/logoPresets';

interface DptAnnouncementModalProps {
  config: PilkadesConfig;
  mascotSrc?: string;
}

export const DptAnnouncementModal: React.FC<DptAnnouncementModalProps> = ({ config, mascotSrc }) => {
  const [isOpen, setIsOpen] = useState(false);
  const phase = getPhaseInfo(config.dataPhase || 'DPT');

  useEffect(() => {
    try {
      const alreadyDismissed = sessionStorage.getItem('pilkades_dpt_announcement_seen');
      if (!alreadyDismissed) {
        // Tampilkan sedikit delay setelah splash screen selesai
        const timer = setTimeout(() => {
          setIsOpen(true);
        }, 800);
        return () => clearTimeout(timer);
      }
    } catch {
      setIsOpen(true);
    }
  }, []);

  const handleClose = () => {
    try {
      sessionStorage.setItem('pilkades_dpt_announcement_seen', '1');
    } catch {}
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dpt-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200"
    >
      <div className="bg-white border-2 border-b-6 border-slate-300 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl relative animate-in zoom-in-95 duration-200">
        {/* Top Header Ribbon */}
        <div className="bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 px-6 py-4 text-slate-900 border-b-4 border-amber-600 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-white/30 border border-white/50 flex items-center justify-center text-amber-950 shrink-0 shadow-xs">
              <Megaphone className="w-5 h-5 text-amber-950" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-amber-950/80 block leading-tight">
                PENGUMUMAN RESMI P2KD
              </span>
              <h2 id="dpt-modal-title" className="text-base sm:text-lg font-black text-slate-950 leading-tight">
                Data Pemilih Tetap (DPT) Telah Ditetapkan
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="p-1.5 rounded-xl bg-white/20 hover:bg-white/40 text-slate-900 transition-colors cursor-pointer"
            aria-label="Tutup Pengumuman"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-7 space-y-4 text-slate-800">
          {/* Card Highlight Maskot */}
          <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#FFF9E6] border-2 border-[#FFD666]">
            <img
              src={mascotSrc || DEFAULT_MASCOT_GLAWU}
              alt="Maskot Glawu"
              className="w-16 h-16 sm:w-20 sm:h-20 object-contain shrink-0 duo-float"
            />
            <div className="space-y-1 text-xs sm:text-sm">
              <div className="flex items-center gap-1.5">
                <span className="px-2 py-0.5 rounded-lg bg-[#FFC800] text-amber-950 text-[10px] font-black uppercase tracking-wider">
                  Status DPT Sah
                </span>
                <span className="text-xs font-bold text-amber-700">Pilkades {config.desa || 'Gunungjaya'} 2026</span>
              </div>
              <p className="font-extrabold text-slate-900 leading-snug">
                Portal ini memuat data resmi <u>Daftar Pemilih Tetap (DPT)</u> Pemilihan Kepala Desa {config.desa || 'Gunungjaya'}.
              </p>
            </div>
          </div>

          {/* Ketentuan DPT: Tidak Bisa Dirubah / Ditambah Lagi */}
          <div className="p-4 rounded-2xl bg-red-50 border-2 border-red-200 text-xs sm:text-sm text-red-950 space-y-2">
            <div className="flex items-center gap-2 font-black text-red-700 uppercase tracking-wide text-xs">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>Ketentuan Hukum DPT</span>
            </div>
            <p className="font-semibold leading-relaxed">
              Sesuai peraturan Pilkades, data pemilih pada portal ini merupakan <strong>Daftar Pemilih Tetap (DPT)</strong> yang telah disahkan dan bersifat final (tidak dapat diubah, diperbaiki, atau ditambahkan pemilih baru lagi).
            </p>
            <p className="text-slate-600 text-[11px] sm:text-xs pt-1 border-t border-red-200/80">
              ⚠️ <em>Jika NIK Anda belum terdaftar, mohon maaf data pemilih sudah ditutup dan tidak dapat didaftarkan kembali ke dalam DPT.</em>
            </p>
          </div>

          {/* Ringkasan Informasi */}
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-center justify-between">
            <span className="font-bold">Wilayah Pemilihan:</span>
            <span className="font-black text-slate-800">Desa {config.desa || 'Gunungjaya'} • 5 TPS Resmi</span>
          </div>

          {/* Tombol Aksi */}
          <div className="pt-2">
            <button
              type="button"
              onClick={handleClose}
              className="w-full py-3.5 px-5 bg-[#58CC02] hover:bg-[#4eb302] text-white font-black rounded-2xl text-xs sm:text-sm uppercase tracking-wider transition-all border-b-4 border-[#46A302] active:border-b-0 active:translate-y-1 flex items-center justify-center gap-2 shadow-sm cursor-pointer"
            >
              <span>Saya Mengerti, Lanjutkan Cek DPT</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
