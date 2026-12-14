import React, { useState } from 'react';
import { Star, ShieldCheck, CheckCircle2, X } from 'lucide-react';

export default function RatingModal({
  isOpen,
  partnerName,
  partnerItemTitle,
  onClose,
  onSubmitRating,
}) {
  const [accuracyRating, setAccuracyRating] = useState(5);
  const [punctualityRating, setPunctualityRating] = useState(5);
  const [reviewText, setReviewText] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmitRating({
      accuracyRating,
      punctualityRating,
      reviewText: reviewText.trim(),
    });
  };

  const renderStars = (value, onChange) => (
    <div className="flex items-center gap-1.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange(star)}
          aria-label={`Beri ${star} bintang`}
          className="rounded-lg p-1 transition hover:scale-110 focus:outline-none"
        >
          <Star
            className={`h-7 w-7 transition ${
              star <= value
                ? 'fill-amber-400 text-amber-400'
                : 'text-slate-200 hover:text-amber-300'
            }`}
          />
        </button>
      ))}
    </div>
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rating-modal-title"
    >
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-100 bg-emerald-50/60 px-5 py-4">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            <h2
              id="rating-modal-title"
              className="text-base font-bold text-slate-900"
            >
              Penilaian 2-Arah Pasca Barter
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal"
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-200/60 hover:text-slate-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-5">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600">
            Serah terima <strong className="text-slate-900">{partnerItemTitle}</strong>{' '}
            dengan <strong className="text-slate-900">{partnerName}</strong> telah
            dikonfirmasi. Beri penilaian jujur untuk menjaga kepercayaan komunitas
            kampus.
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-800">
              1. Akurasi Deskripsi &amp; Kondisi Barang
            </label>
            <p className="text-[11px] text-slate-500">
              Apakah kondisi fisik &amp; catatan minus sesuai dengan kenyataan?
            </p>
            {renderStars(accuracyRating, setAccuracyRating)}
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-800">
              2. Ketepatan Waktu &amp; Sikap COD
            </label>
            <p className="text-[11px] text-slate-500">
              Apakah lawan transaksi hadir tepat waktu di titik aman kampus?
            </p>
            {renderStars(punctualityRating, setPunctualityRating)}
          </div>

          <div>
            <label
              htmlFor="review-note"
              className="mb-1.5 block text-xs font-bold text-slate-800"
            >
              Ulasan Singkat (Opsional)
            </label>
            <textarea
              id="review-note"
              rows={2}
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              placeholder="Contoh: Barang sesuai deskripsi, ramah dan tepat waktu di Kantin TUS."
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
            />
          </div>

          <div className="flex items-center gap-2 rounded-xl bg-blue-50 px-3 py-2 text-[11px] text-blue-800">
            <ShieldCheck className="h-4 w-4 shrink-0 text-blue-700" />
            <span>
              Menyelesaikan ulasan juga akan memperbarui skor reputasi akunmu
              secara otomatis.
            </span>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-blue-800"
          >
            Kirim Penilaian &amp; Selesaikan Barter
          </button>
        </form>
      </div>
    </div>
  );
}
