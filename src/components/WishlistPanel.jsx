import React, { useState } from 'react';
import {
  Bell,
  Plus,
  Trash2,
  Sparkles,
  ArrowRight,
  MapPin,
  ShieldCheck,
  BookmarkCheck,
} from 'lucide-react';
import { GRADE_INFO, formatRupiah } from '../data/mockData';

export default function WishlistPanel({
  wishlist,
  onAddWishlist,
  onRemoveWishlist,
  matchedAlerts,
  onInspectMatch,
}) {
  const [keyword, setKeyword] = useState('');
  const [minGrade, setMinGrade] = useState('B');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (keyword.trim().length < 2) return;
    onAddWishlist({
      keyword: keyword.trim(),
      minGrade,
    });
    setKeyword('');
    setMinGrade('B');
  };

  return (
    <section className="space-y-6">
      {/* Header */}
      <div className="rounded-2xl border border-slate-200 bg-gradient-to-r from-amber-50/70 via-white to-slate-50 p-5 sm:p-6">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
          <Bell className="h-3.5 w-3.5" />
          Pemantauan Real-Time Kampus
        </div>
        <h1 className="mt-2 text-xl font-bold text-slate-900 sm:text-2xl">
          Wishlist Barter &amp; Notifikasi Otomatis
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-slate-600">
          Simpan barang yang sedang kamu cari beserta batas minimum grade kondisi.
          Silih akan langsung memberi notifikasi saat ada mahasiswa yang
          menayangkannya.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Add & Manage Wishlist */}
        <div className="space-y-5 lg:col-span-5">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4"
          >
            <h2 className="text-base font-bold text-slate-900">
              Tambah Target Wishlist
            </h2>

            <div>
              <label
                htmlFor="wish-keyword"
                className="mb-1.5 block text-xs font-semibold text-slate-700"
              >
                Kata Kunci Barang yang Dicari
              </label>
              <input
                id="wish-keyword"
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Contoh: Keyboard, Lampu Meja, Buku Algoritma..."
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Grade Kondisi Minimum yang Diterima
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['A', 'B', 'C']).map((g) => {
                  const info = GRADE_INFO[g];
                  const active = minGrade === g;
                  return (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setMinGrade(g)}
                      className={`rounded-xl border px-3 py-2 text-center text-xs font-bold transition ${
                        active
                          ? 'border-blue-700 bg-blue-50 text-blue-700 ring-2 ring-blue-700/15'
                          : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      Min. {info.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="submit"
              disabled={keyword.trim().length < 2}
              className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                keyword.trim().length >= 2
                  ? 'bg-blue-700 text-white hover:bg-blue-800'
                  : 'cursor-not-allowed bg-slate-200 text-slate-400'
              }`}
            >
              <Plus className="h-4 w-4" />
              Simpan ke Wishlist
            </button>
          </form>

          {/* Saved Wishlist Items */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <BookmarkCheck className="h-4 w-4 text-blue-700" />
                Daftar Wishlist Aktif ({wishlist.length})
              </h3>
            </div>

            {wishlist.length === 0 ? (
              <p className="rounded-xl border border-dashed border-slate-200 p-4 text-center text-xs text-slate-500">
                Belum ada wishlist. Tambahkan barang di atas untuk memantau
                kecocokan otomatis.
              </p>
            ) : (
              <ul className="space-y-2.5">
                {wishlist.map((wish) => {
                  const gradeInfo = GRADE_INFO[wish.minGrade] || GRADE_INFO.B;
                  return (
                    <li
                      key={wish.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-900">
                          {wish.keyword}
                        </p>
                        <div className="mt-1 flex items-center gap-2 text-[11px] text-slate-500">
                          <span
                            className={`inline-flex items-center rounded-full border px-2 py-0.5 font-semibold ${gradeInfo.badgeClass}`}
                          >
                            Min. {gradeInfo.label}
                          </span>
                          <span>• {wish.createdAt}</span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveWishlist(wish.id)}
                        aria-label={`Hapus ${wish.keyword}`}
                        className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>

        {/* Right: Notifikasi Wishlist Panel */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3.5">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                  <Bell className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    Notifikasi Wishlist
                  </h2>
                  <p className="text-xs text-slate-500">
                    Listing aktif yang cocok dengan kriteria wishlist kamu
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-800">
                {matchedAlerts.length} Kecocokan
              </span>
            </div>

            {matchedAlerts.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/50 px-6 py-12 text-center">
                <Sparkles className="mx-auto h-8 w-8 text-slate-400" />
                <p className="mt-2 text-sm font-semibold text-slate-800">
                  Belum ada kecocokan baru saat ini
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Coba tambahkan kata kunci seperti &ldquo;Keyboard&rdquo;,
                  &ldquo;Mouse&rdquo;, atau &ldquo;Lampu&rdquo; dengan grade
                  minimum B.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {matchedAlerts.map(({ wish, listing }) => {
                  const gradeInfo = GRADE_INFO[listing.grade] || GRADE_INFO.B;
                  return (
                    <div
                      key={`${wish.id}-${listing.id}`}
                      className="flex flex-col justify-between gap-4 rounded-xl border border-amber-200 bg-amber-50/40 p-4 transition hover:bg-amber-50/70 sm:flex-row sm:items-center"
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-500 px-2 py-0.5 text-[11px] font-bold text-white">
                            <Sparkles className="h-3 w-3" />
                            Cocok Wishlist: {wish.keyword}
                          </span>
                          <span
                            className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-bold ${gradeInfo.badgeClass}`}
                          >
                            {gradeInfo.label}
                          </span>
                        </div>

                        <h3 className="text-sm font-bold text-slate-900">
                          {listing.title}
                        </h3>

                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
                          <span className="font-semibold text-slate-800">
                            ~{formatRupiah(listing.estimatedValue)}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5 text-blue-700" />
                            {listing.codLocation}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                            {listing.owner.name}
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onInspectMatch(listing)}
                        className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-blue-800"
                      >
                        Lihat Kecocokan
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
