import React, { useMemo, useState } from 'react';
import {
  Sparkles,
  MapPin,
  ShieldCheck,
  Star,
  ArrowRightLeft,
  SlidersHorizontal,
  Repeat,
  AlertCircle,
} from 'lucide-react';
import { GRADE_INFO, formatRupiah } from '../data/mockData';
import ProductIllustration from './ProductIllustration';

export default function SmartMatchFeed({
  listings,
  searchQuery,
  selectedCategory,
  onProposeBarter,
  onGoToUpload,
}) {
  const [sortByMatch, setSortByMatch] = useState(true);

  const filteredListings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = listings.filter((item) => {
      const matchCategory =
        selectedCategory === 'Semua' || item.category === selectedCategory;
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.desiredItem.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.codLocation.toLowerCase().includes(q) ||
        item.owner.name.toLowerCase().includes(q);
      return matchCategory && matchQuery;
    });

    if (sortByMatch) {
      return [...list].sort((a, b) => b.matchPercent - a.matchPercent);
    }
    return list;
  }, [listings, searchQuery, selectedCategory, sortByMatch]);

  return (
    <section className="space-y-6">
      {/* Hero / Contextual Barter Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-gradient-to-r from-slate-50 via-white to-blue-50/60 p-5 sm:flex-row sm:items-center sm:p-6">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
            <Sparkles className="h-3.5 w-3.5" />
            Smart Matches untuk Kamu
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Temukan Barter &amp; Tukar Tambah di Kampus
          </h1>
          <p className="max-w-2xl text-sm text-slate-600">
            Rekomendasi barang mahasiswa Telkom University Surabaya berdasarkan
            wishlist, estimasi nilai wajar, dan titik COD aman di area kampus.
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setSortByMatch((prev) => !prev)}
            className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition ${
              sortByMatch
                ? 'border-blue-700 bg-blue-700 text-white shadow-xs'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            {sortByMatch ? 'Urutan: Kecocokan Tertinggi' : 'Urutan: Terbaru'}
          </button>
          <button
            type="button"
            onClick={onGoToUpload}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-blue-700 hover:text-blue-700"
          >
            + Unggah Barangmu
          </button>
        </div>
      </div>

      {/* Results Summary */}
      <div className="flex items-center justify-between text-xs text-slate-500">
        <span>
          Menampilkan <strong className="text-slate-900">{filteredListings.length}</strong>{' '}
          barang terkurasi
          {selectedCategory !== 'Semua' ? ` di kategori ${selectedCategory}` : ''}
        </span>
        <span className="hidden sm:inline">
          Semua pengguna terverifikasi email <code className="font-mono text-slate-700">.ac.id</code>
        </span>
      </div>

      {/* Empty State */}
      {filteredListings.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50/50 px-6 py-14 text-center">
          <AlertCircle className="h-10 w-10 text-slate-400" />
          <h3 className="mt-3 text-base font-semibold text-slate-900">
            Barang belum ditemukan
          </h3>
          <p className="mt-1 max-w-md text-sm text-slate-500">
            Coba ubah kata kunci pencarian atau pilih kategori lain untuk melihat
            daftar barang barter mahasiswa.
          </p>
        </div>
      ) : (
        /* Grid of Cards */
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredListings.map((item) => {
            const grade = GRADE_INFO[item.grade] || GRADE_INFO.B;
            return (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
              >
                {/* Media + Badges */}
                <div className="relative border-b border-slate-100">
                  <ProductIllustration item={item} className="h-44" />

                  {/* Smart Match Pill */}
                  <div className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-blue-700 px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">
                    <Sparkles className="h-3 w-3" />
                    {item.matchPercent}% Cocok
                  </div>

                  {/* Condition Grade Badge */}
                  <div
                    className={`absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold shadow-xs ${grade.badgeClass}`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${grade.dotClass}`} />
                    {grade.label}
                  </div>
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-slate-500">
                      <span>{item.category}</span>
                      <span className="font-semibold text-slate-700">
                        ~{formatRupiah(item.estimatedValue)}
                      </span>
                    </div>

                    <h2 className="line-clamp-2 text-base font-bold leading-snug text-slate-900">
                      {item.title}
                    </h2>

                    {/* Desired Item Box */}
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5">
                      <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                        <Repeat className="h-3 w-3 text-blue-700" />
                        Mencari:
                      </div>
                      <p className="mt-0.5 line-clamp-1 text-xs font-semibold text-slate-800">
                        {item.desiredItem}
                      </p>
                    </div>

                    {/* Honest Note Preview */}
                    <p className="line-clamp-2 text-xs leading-relaxed text-slate-500">
                      <span className="font-semibold text-slate-700">Catatan: </span>
                      {item.honestNote}
                    </p>
                  </div>

                  {/* Footer: Location, Owner, CTA */}
                  <div className="mt-4 space-y-3 border-t border-slate-100 pt-3">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-1 text-slate-600">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-blue-700" />
                        <span className="truncate font-medium">{item.codLocation}</span>
                      </div>

                      <div className="flex items-center gap-1 text-slate-700">
                        <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                        <span className="max-w-[85px] truncate font-medium">
                          {item.owner.name}
                        </span>
                        <Star className="h-3 w-3 shrink-0 fill-amber-400 text-amber-400" />
                        <span className="font-semibold">{item.owner.rating.toFixed(1)}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onProposeBarter(item)}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800 active:scale-[0.99]"
                    >
                      <ArrowRightLeft className="h-4 w-4" />
                      Ajukan Barter
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
