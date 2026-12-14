import React, { useState } from 'react';
import {
  X,
  ShieldCheck,
  Star,
  Package,
  FileCheck2,
  LogOut,
  MapPin,
  ArrowLeftRight,
  PlusCircle,
  GraduationCap,
  Mail,
} from 'lucide-react';
import { GRADE_INFO, formatRupiah } from '../data/mockData';
import ProductIllustration from './ProductIllustration';

export default function ProfileModal({
  isOpen,
  user,
  myItems,
  completedDeals,
  onClose,
  onGoToUpload,
  onLogout,
}) {
  const [activeProfileTab, setActiveProfileTab] = useState('items'); // 'items' | 'transparency'

  if (!isOpen || !user) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
    >
      <div className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
        {/* Header: Profile Identity & Reputation */}
        <div className="border-b border-slate-200 bg-slate-50/80 px-5 py-4 sm:px-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-700 text-lg font-extrabold text-white shadow-xs">
                {user.initials}
              </div>

              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2
                    id="profile-modal-title"
                    className="text-lg font-extrabold text-slate-900"
                  >
                    {user.name}
                  </h2>
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Terverifikasi .ac.id
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1 font-medium">
                    <GraduationCap className="h-3.5 w-3.5 text-blue-700" />
                    {user.prodi} — {user.campus || 'Telkom University Surabaya'}
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-500">
                    <Mail className="h-3.5 w-3.5 text-slate-400" />
                    {user.email}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup profil"
              className="rounded-xl p-1.5 text-slate-400 transition hover:bg-slate-200/70 hover:text-slate-700"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Reputation & Summary Strip */}
          <div className="mt-4 grid grid-cols-3 gap-2.5">
            <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5">
              <p className="text-[11px] font-medium text-slate-500">
                Skor Reputasi
              </p>
              <p className="mt-0.5 flex items-center gap-1 text-sm font-extrabold text-slate-900">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                {Number(user.rating).toFixed(1)}/5.0
                <span className="text-[11px] font-normal text-slate-400">
                  ({user.ratingCount || 0} ulasan)
                </span>
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5">
              <p className="text-[11px] font-medium text-slate-500">
                Barang Aktif
              </p>
              <p className="mt-0.5 text-sm font-extrabold text-blue-700">
                {myItems.length} Barang
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5">
              <p className="text-[11px] font-medium text-slate-500">
                Barter Selesai
              </p>
              <p className="mt-0.5 text-sm font-extrabold text-emerald-700">
                {completedDeals.length} Transaksi
              </p>
            </div>
          </div>

          {/* Modal Tabs */}
          <div className="mt-4 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveProfileTab('items')}
              className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                activeProfileTab === 'items'
                  ? 'bg-blue-700 text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              <Package className="h-4 w-4" />
              Barang Saya ({myItems.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveProfileTab('transparency')}
              className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                activeProfileTab === 'transparency'
                  ? 'bg-blue-700 text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              <FileCheck2 className="h-4 w-4" />
              Laporan Transparansi ({completedDeals.length})
            </button>
          </div>
        </div>

        {/* Scrollable Tab Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {activeProfileTab === 'items' ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Koleksi Barang Barter Kamu
                  </h3>
                  <p className="text-xs text-slate-500">
                    Barang di bawah ini dapat ditawarkan di Ruang Negosiasi
                    (Deal Room).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onGoToUpload();
                  }}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700 border border-blue-200 transition hover:bg-blue-100"
                >
                  <PlusCircle className="h-3.5 w-3.5" />
                  Unggah Baru
                </button>
              </div>

              {myItems.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center text-xs text-slate-500">
                  Kamu belum memiliki barang. Klik &ldquo;Unggah Baru&rdquo;
                  untuk menambahkan barang barter pertama kamu.
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {myItems.map((item) => {
                    const grade = GRADE_INFO[item.grade] || GRADE_INFO.B;
                    return (
                      <div
                        key={item.id}
                        className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-2xs"
                      >
                        <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-slate-100">
                          <ProductIllustration item={item} className="h-full" />
                        </div>

                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex items-center justify-between gap-1.5">
                            <span
                              className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold ${grade.badgeClass}`}
                            >
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${grade.dotClass}`}
                              />
                              {grade.label}
                            </span>
                            <span className="text-xs font-bold text-blue-700">
                              {formatRupiah(item.estimatedValue)}
                            </span>
                          </div>

                          <h4 className="truncate text-sm font-bold text-slate-900">
                            {item.title}
                          </h4>

                          <p className="line-clamp-2 text-[11px] leading-relaxed text-slate-500">
                            {item.honestNote}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  Riwayat Barter Selesai &amp; Audit Transparansi
                </h3>
                <p className="text-xs text-slate-500">
                  Catatan transaksi yang telah dikonfirmasi serah terima beserta
                  penilaian akurasi kondisi barang.
                </p>
              </div>

              {completedDeals.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center text-xs text-slate-500">
                  Belum ada riwayat barter selesai. Selesaikan kesepakatan di
                  Deal Room untuk mencatat laporan transparansi.
                </div>
              ) : (
                <div className="space-y-3">
                  {completedDeals.map((deal) => (
                    <div
                      key={deal.id}
                      className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                        <span className="font-semibold text-slate-500">
                          {deal.date}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-bold text-emerald-700">
                          ✓ Serah Terima Terkonfirmasi
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-900">
                        <span>
                          {deal.myItemTitle} (Grade {deal.myItemGrade})
                        </span>
                        <ArrowLeftRight className="h-3.5 w-3.5 text-blue-700" />
                        <span className="text-blue-700">
                          {deal.partnerItemTitle} (Grade {deal.partnerItemGrade})
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
                        <span className="inline-flex items-center gap-1">
                          <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                          Lawan: <strong>{deal.partnerName}</strong> (
                          {deal.partnerProdi})
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-blue-700" />
                          {deal.codLocation}
                        </span>
                        <span className="font-semibold text-slate-800">
                          {deal.cashScheme}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 pt-2 text-[11px]">
                        <div className="flex items-center gap-3 font-semibold text-slate-700">
                          <span className="inline-flex items-center gap-1">
                            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                            Akurasi: {deal.accuracyRating}/5
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                            Ketepatan Waktu: {deal.punctualityRating}/5
                          </span>
                        </div>
                        {deal.reviewNote && (
                          <span className="italic text-slate-500">
                            &ldquo;{deal.reviewNote}&rdquo;
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer with Logout */}
        <div className="flex items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-5 py-3.5 sm:px-6">
          <span className="text-[11px] text-slate-500">
            Sesi tersimpan otomatis di browser (localStorage).
          </span>
          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-bold text-rose-700 transition hover:bg-rose-100"
          >
            <LogOut className="h-4 w-4" />
            Keluar (Logout)
          </button>
        </div>
      </div>
    </div>
  );
}
