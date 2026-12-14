import React, { useState } from 'react';
import {
  Camera,
  CheckCircle2,
  Sparkles,
  AlertTriangle,
  Upload,
  ShieldCheck,
  Wand2,
  Trash2,
} from 'lucide-react';
import {
  CATEGORIES,
  COD_SAFE_POINTS,
  GRADE_INFO,
  SAMPLE_UPLOAD_PHOTOS,
  formatRupiah,
} from '../data/mockData';

const PHOTO_SLOTS = [
  { key: 'front', label: 'Tampak Depan', hint: 'Foto utama barang' },
  { key: 'back', label: 'Tampak Belakang', hint: 'Bagian belakang / port' },
  { key: 'side', label: 'Tampak Samping', hint: 'Ketebalan & sisi barang' },
  { key: 'defect', label: 'Detail Minus', hint: 'Zoom lecet / kondisi jujur' },
];

export default function UploadItemForm({ onAddListing }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Elektronik');
  const [grade, setGrade] = useState('B');
  const [honestNote, setHonestNote] = useState('');
  const [desiredItem, setDesiredItem] = useState('');
  const [estimatedValue, setEstimatedValue] = useState('');
  const [codLocation, setCodLocation] = useState(COD_SAFE_POINTS[0]);
  const [photos, setPhotos] = useState({
    front: null,
    back: null,
    side: null,
    defect: null,
  });

  const filledPhotosCount = Object.values(photos).filter(Boolean).length;
  const isFormValid =
    title.trim().length >= 3 &&
    honestNote.trim().length >= 10 &&
    desiredItem.trim().length >= 3 &&
    Number(estimatedValue) >= 1000 &&
    filledPhotosCount === 4;

  const handlePhotoUpload = (slotKey, event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setPhotos((prev) => ({
        ...prev,
        [slotKey]: { name: file.name, url: reader.result },
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleUseSamplePhotos = () => {
    setPhotos({
      front: {
        name: 'contoh-depan.svg',
        url: SAMPLE_UPLOAD_PHOTOS[0].url,
      },
      back: {
        name: 'contoh-belakang.svg',
        url: SAMPLE_UPLOAD_PHOTOS[1].url,
      },
      side: {
        name: 'contoh-samping.svg',
        url: SAMPLE_UPLOAD_PHOTOS[2].url,
      },
      defect: {
        name: 'contoh-minus.svg',
        url: SAMPLE_UPLOAD_PHOTOS[3].url,
      },
    });
  };

  const handleClearPhoto = (slotKey) => {
    setPhotos((prev) => ({ ...prev, [slotKey]: null }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isFormValid) return;

    const photoArray = PHOTO_SLOTS.map((s) => ({
      slot: s.label,
      url: photos[s.key]?.url,
    }));

    onAddListing({
      title: title.trim(),
      category,
      grade,
      honestNote: honestNote.trim(),
      desiredItem: desiredItem.trim(),
      estimatedValue: Number(estimatedValue),
      codLocation,
      photos: photoArray,
    });

    // Reset form
    setTitle('');
    setCategory('Elektronik');
    setGrade('B');
    setHonestNote('');
    setDesiredItem('');
    setEstimatedValue('');
    setCodLocation(COD_SAFE_POINTS[0]);
    setPhotos({ front: null, back: null, side: null, defect: null });
  };

  return (
    <section className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:flex-row sm:items-center sm:p-6">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
            <ShieldCheck className="h-3.5 w-3.5" />
            Protokol Kejujuran &amp; Pencegahan Kesalahan
          </div>
          <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">
            Unggah &amp; Verifikasi Kondisi Barang
          </h1>
          <p className="text-sm text-slate-600">
            Lengkapi 4 sudut foto dan catatan kondisi jujur agar calon lawan
            barter merasa aman sebelum COD di kampus.
          </p>
        </div>

        <button
          type="button"
          onClick={handleUseSamplePhotos}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
        >
          <Wand2 className="h-4 w-4" />
          Gunakan Foto Contoh (4 Sudut)
        </button>
      </div>

      {/* Two-Column Verification Form */}
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-6 lg:grid-cols-12"
      >
        {/* Left Column: 4 Photo Upload Slots & Condition Grading */}
        <div className="space-y-6 lg:col-span-6">
          {/* 4-Slot Photo Verification */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  1. Foto Verifikasi 4 Sudut
                </h2>
                <p className="text-xs text-slate-500">
                  Wajib unggah keempat sudut untuk transparansi kondisi barang.
                </p>
              </div>
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                  filledPhotosCount === 4
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-amber-50 text-amber-700'
                }`}
              >
                {filledPhotosCount}/4 Terisi
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              {PHOTO_SLOTS.map((slot) => {
                const uploaded = photos[slot.key];
                return (
                  <div
                    key={slot.key}
                    className={`relative flex h-40 flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed transition ${
                      uploaded
                        ? 'border-emerald-300 bg-emerald-50/20'
                        : 'border-slate-200 bg-slate-50 hover:border-blue-400 hover:bg-blue-50/30'
                    }`}
                  >
                    {uploaded ? (
                      <>
                        <img
                          src={uploaded.url}
                          alt={slot.label}
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-slate-900/75 px-2.5 py-1.5 text-white backdrop-blur-xs">
                          <span className="truncate text-[11px] font-semibold">
                            {slot.label}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleClearPhoto(slot.key)}
                            aria-label={`Hapus ${slot.label}`}
                            className="rounded p-0.5 text-slate-200 hover:bg-white/20 hover:text-white"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </>
                    ) : (
                      <label className="flex h-full w-full cursor-pointer flex-col items-center justify-center p-3 text-center">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-blue-700 shadow-xs">
                          <Camera className="h-4 w-4" />
                        </div>
                        <span className="mt-2 text-xs font-bold text-slate-800">
                          {slot.label}
                        </span>
                        <span className="mt-0.5 text-[11px] text-slate-500">
                          {slot.hint}
                        </span>
                        <span className="mt-2 inline-flex items-center gap-1 rounded-md bg-white px-2 py-0.5 text-[10px] font-semibold text-blue-700 border border-slate-200">
                          <Upload className="h-3 w-3" /> Pilih File
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handlePhotoUpload(slot.key, e)}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive Condition Grading Selector */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <h2 className="text-base font-bold text-slate-900">
              2. Pilih Grade Kondisi Barang
            </h2>
            <p className="mb-3.5 text-xs text-slate-500">
              Penilaian jujur meningkatkan skor reputasi dan mencegah pembatalan
              saat COD.
            </p>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {(['A', 'B', 'C']).map((key) => {
                const info = GRADE_INFO[key];
                const selected = grade === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setGrade(key)}
                    className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition ${
                      selected
                        ? 'border-blue-700 bg-blue-50/60 ring-2 ring-blue-700/15'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-bold ${info.badgeClass}`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${info.dotClass}`}
                        />
                        {info.label}
                      </span>
                      {selected && (
                        <CheckCircle2 className="h-4 w-4 text-blue-700" />
                      )}
                    </div>
                    <span className="mt-2 text-xs font-bold text-slate-900">
                      {info.sublabel}
                    </span>
                    <span className="mt-0.5 text-[11px] text-slate-500">
                      {key === 'A' && 'Mulus, fungsi 100%, hampir tanpa bekas.'}
                      {key === 'B' && 'Fungsi normal, ada lecet pemakaian wajar.'}
                      {key === 'C' && 'Ada minus terlihat, tetap berfungsi baik.'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Details, Honest Note, Wishlist & Submit */}
        <div className="space-y-6 lg:col-span-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
            <h2 className="text-base font-bold text-slate-900">
              3. Detail Barang &amp; Catatan Jujur
            </h2>

            {/* Title */}
            <div>
              <label
                htmlFor="item-title"
                className="mb-1.5 block text-xs font-semibold text-slate-700"
              >
                Nama Barang <span className="text-rose-500">*</span>
              </label>
              <input
                id="item-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Contoh: Logitech G304 Lightspeed Wireless"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
              />
            </div>

            {/* Category & COD Point */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="item-category"
                  className="mb-1.5 block text-xs font-semibold text-slate-700"
                >
                  Kategori
                </label>
                <select
                  id="item-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
                >
                  {CATEGORIES.filter((c) => c !== 'Semua').map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="item-cod"
                  className="mb-1.5 block text-xs font-semibold text-slate-700"
                >
                  Titik COD Kampus
                </label>
                <select
                  id="item-cod"
                  value={codLocation}
                  onChange={(e) => setCodLocation(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
                >
                  {COD_SAFE_POINTS.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Mandatory Honest Defect Note */}
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="honest-note"
                  className="text-xs font-semibold text-slate-700"
                >
                  Catatan Kondisi Jujur (Minus/Cacat){' '}
                  <span className="text-rose-500">*</span>
                </label>
                <span className="text-[11px] text-slate-400">
                  Min. 10 karakter ({honestNote.trim().length}/10)
                </span>
              </div>
              <textarea
                id="honest-note"
                rows={3}
                value={honestNote}
                onChange={(e) => setHonestNote(e.target.value)}
                placeholder="Jelaskan sejujurnya jika ada lecet, goresan, baterai agak boros, atau tulis 'Tidak ada minus, fungsi 100% normal'."
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
              />
            </div>

            {/* Desired Item & Fair Value */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="desired-item"
                  className="mb-1.5 block text-xs font-semibold text-slate-700"
                >
                  Barang yang Dicari (Wishlist){' '}
                  <span className="text-rose-500">*</span>
                </label>
                <input
                  id="desired-item"
                  type="text"
                  value={desiredItem}
                  onChange={(e) => setDesiredItem(e.target.value)}
                  placeholder="Contoh: Buku Algoritma / Stand Laptop"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
                />
              </div>

              <div>
                <label
                  htmlFor="estimated-value"
                  className="mb-1.5 block text-xs font-semibold text-slate-700"
                >
                  Estimasi Nilai Wajar (Rp){' '}
                  <span className="text-rose-500">*</span>
                </label>
                <input
                  id="estimated-value"
                  type="number"
                  min="1000"
                  step="5000"
                  value={estimatedValue}
                  onChange={(e) => setEstimatedValue(e.target.value)}
                  placeholder="Contoh: 250000"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
                />
                {Number(estimatedValue) >= 1000 && (
                  <p className="mt-1 text-[11px] font-medium text-slate-500">
                    Terbaca: {formatRupiah(estimatedValue)}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* HCI Readiness Checklist & Submit */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-4">
            <div className="flex items-start gap-2.5">
              <AlertTriangle
                className={`mt-0.5 h-4 w-4 shrink-0 ${
                  isFormValid ? 'text-emerald-600' : 'text-amber-500'
                }`}
              />
              <div className="text-xs text-slate-600">
                <p className="font-semibold text-slate-800">
                  Syarat Penayangan Smart Matching:
                </p>
                <ul className="mt-1.5 grid grid-cols-1 gap-1 sm:grid-cols-2">
                  <li
                    className={
                      filledPhotosCount === 4
                        ? 'text-emerald-700 font-medium'
                        : 'text-slate-500'
                    }
                  >
                    {filledPhotosCount === 4 ? '✓' : '○'} 4 Foto Sudut Lengkap
                  </li>
                  <li
                    className={
                      title.trim().length >= 3
                        ? 'text-emerald-700 font-medium'
                        : 'text-slate-500'
                    }
                  >
                    {title.trim().length >= 3 ? '✓' : '○'} Nama Barang Jelas
                  </li>
                  <li
                    className={
                      honestNote.trim().length >= 10
                        ? 'text-emerald-700 font-medium'
                        : 'text-slate-500'
                    }
                  >
                    {honestNote.trim().length >= 10 ? '✓' : '○'} Catatan Kondisi
                    Jujur
                  </li>
                  <li
                    className={
                      desiredItem.trim().length >= 3 &&
                      Number(estimatedValue) >= 1000
                        ? 'text-emerald-700 font-medium'
                        : 'text-slate-500'
                    }
                  >
                    {desiredItem.trim().length >= 3 &&
                    Number(estimatedValue) >= 1000
                      ? '✓'
                      : '○'}{' '}
                    Wishlist &amp; Estimasi Nilai
                  </li>
                </ul>
              </div>
            </div>

            <button
              type="submit"
              disabled={!isFormValid}
              className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition ${
                isFormValid
                  ? 'bg-blue-700 text-white shadow-sm hover:bg-blue-800'
                  : 'cursor-not-allowed bg-slate-200 text-slate-400'
              }`}
            >
              <Sparkles className="h-4 w-4" />
              Tayangkan ke Smart Matching
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}
