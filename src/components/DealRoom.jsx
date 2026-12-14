import React, { useEffect, useState } from 'react';
import {
  Handshake,
  ArrowLeftRight,
  ShieldCheck,
  MapPin,
  Send,
  Lock,
  CheckCircle2,
  Coins,
  AlertCircle,
  Star,
  ArrowLeft,
} from 'lucide-react';
import { GRADE_INFO, formatRupiah } from '../data/mockData';
import ProductIllustration from './ProductIllustration';
import RatingModal from './RatingModal';

const DEAL_SAFE_POINTS = [
  'Pos Satpam Kampus',
  'Perpustakaan',
  'Kantin Utama',
];

const QUICK_REPLIES = [
  'Bisa ketemu di kampus jam istirahat?',
  'Kondisi sesuai catatan jujur ya?',
  'Setuju dengan selisih tambah cash-nya!',
];

export default function DealRoom({
  partnerItem,
  myItems,
  user,
  onBackToFeed,
  onCompleteDeal,
}) {
  const [selectedMyItemId, setSelectedMyItemId] = useState(
    myItems[0]?.id || ''
  );
  const [plusCashEnabled, setPlusCashEnabled] = useState(false);
  const [cashDirection, setCashDirection] = useState('me'); // 'me' | 'partner'
  const [cashAmount, setCashAmount] = useState(50000);
  const [safePoint, setSafePoint] = useState(DEAL_SAFE_POINTS[0]);
  const [dealStatus, setDealStatus] = useState('negotiating'); // 'negotiating' | 'locked' | 'completed'
  const [isRatingOpen, setIsRatingOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState([]);

  const myItem =
    myItems.find((i) => i.id === selectedMyItemId) || myItems[0] || null;

  // Reset negotiation state when partnerItem changes
  useEffect(() => {
    if (!partnerItem) return;
    setDealStatus('negotiating');
    setIsRatingOpen(false);

    if (myItem) {
      const diff = partnerItem.estimatedValue - myItem.estimatedValue;
      if (Math.abs(diff) >= 20000) {
        setPlusCashEnabled(true);
        setCashDirection(diff > 0 ? 'me' : 'partner');
        setCashAmount(Math.abs(diff));
      } else {
        setPlusCashEnabled(false);
        setCashAmount(0);
      }
    }

    setMessages([
      {
        id: 'm1',
        sender: 'partner',
        text: `Halo ${user.name.split(' ')[0]}! Barang "${partnerItem.title}" masih tersedia. Mau barter di area kampus?`,
        time: 'Baru saja',
      },
    ]);
  }, [partnerItem?.id]);

  if (!partnerItem) {
    return (
      <section className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50/50 px-6 py-16 text-center">
        <Handshake className="h-12 w-12 text-slate-400" />
        <h2 className="mt-3 text-lg font-bold text-slate-900">
          Ruang Negosiasi Masih Kosong
        </h2>
        <p className="mt-1 max-w-md text-sm text-slate-500">
          Pilih barang dari feed Smart Match lalu klik &ldquo;Ajukan
          Barter&rdquo; untuk memulai perbandingan kondisi dan negosiasi COD.
        </p>
        <button
          type="button"
          onClick={onBackToFeed}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Smart Match
        </button>
      </section>
    );
  }

  const partnerGrade = GRADE_INFO[partnerItem.grade] || GRADE_INFO.B;
  const myGrade = myItem ? GRADE_INFO[myItem.grade] || GRADE_INFO.B : GRADE_INFO.A;
  const valueDiff = myItem
    ? partnerItem.estimatedValue - myItem.estimatedValue
    : 0;

  const handleSendMessage = (textToSend) => {
    const clean = (textToSend ?? chatInput).trim();
    if (!clean) return;
    setMessages((prev) => [
      ...prev,
      {
        id: `msg-${Date.now()}`,
        sender: 'me',
        text: clean,
        time: new Date().toLocaleTimeString('id-ID', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      },
    ]);
    if (textToSend === undefined) setChatInput('');
  };

  const handleLockDeal = () => {
    setDealStatus('locked');
    setMessages((prev) => [
      ...prev,
      {
        id: `sys-${Date.now()}`,
        sender: 'system',
        text: `Kesepakatan dikunci! Titik COD: ${safePoint}.${
          plusCashEnabled && Number(cashAmount) > 0
            ? ` Tambah tunai ${formatRupiah(cashAmount)} (${
                cashDirection === 'me' ? 'dari Kamu' : 'dari Lawan Transaksi'
              }).`
            : ' Barter 0-Cash.'
        }`,
        time: 'Sekarang',
      },
    ]);
  };

  const handleRatingSubmit = (ratingPayload) => {
    setIsRatingOpen(false);
    setDealStatus('completed');
    onCompleteDeal({
      partnerItem,
      myItem,
      safePoint,
      plusCashEnabled,
      cashDirection,
      cashAmount,
      ...ratingPayload,
    });
  };

  return (
    <section className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:flex-row sm:items-center">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onBackToFeed}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Feed
            </button>
            <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700 border border-blue-200">
              <Handshake className="h-3.5 w-3.5" />
              Ruang Negosiasi (Deal Room)
            </span>
          </div>
          <h1 className="text-xl font-bold text-slate-900">
            Perbandingan Kondisi &amp; Kesepakatan Barter
          </h1>
        </div>

        {/* Status Pill */}
        <div className="flex items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${
              dealStatus === 'completed'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                : dealStatus === 'locked'
                ? 'border-blue-200 bg-blue-50 text-blue-700'
                : 'border-amber-200 bg-amber-50 text-amber-800'
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                dealStatus === 'completed'
                  ? 'bg-emerald-500'
                  : dealStatus === 'locked'
                  ? 'bg-blue-600'
                  : 'bg-amber-500'
              }`}
            />
            {dealStatus === 'negotiating' && 'Tahap Negosiasi'}
            {dealStatus === 'locked' && 'Kesepakatan Dikunci — Siap COD'}
            {dealStatus === 'completed' && 'Barter Selesai & Dinilai'}
          </span>
        </div>
      </div>

      {/* Side-by-Side Comparison View */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-11 lg:items-stretch">
        {/* Barang Kamu */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-bold text-white">
                Barang Kamu
              </span>
              {myItem && (
                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-bold ${myGrade.badgeClass}`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${myGrade.dotClass}`} />
                  {myGrade.label} ({myGrade.sublabel})
                </span>
              )}
            </div>

            {/* Selector for User's Own Item */}
            <div>
              <label
                htmlFor="my-item-select"
                className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-slate-500"
              >
                Pilih Barang yang Ditawarkan:
              </label>
              <select
                id="my-item-select"
                disabled={dealStatus !== 'negotiating'}
                value={selectedMyItemId}
                onChange={(e) => setSelectedMyItemId(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-900 focus:border-blue-700 focus:outline-none disabled:opacity-60"
              >
                {myItems.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.title} ({GRADE_INFO[item.grade]?.label} •{' '}
                    {formatRupiah(item.estimatedValue)})
                  </option>
                ))}
              </select>
            </div>

            {myItem && (
              <>
                <div className="overflow-hidden rounded-xl border border-slate-100">
                  <ProductIllustration item={myItem} className="h-36" />
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-base font-bold text-slate-900">
                      {myItem.title}
                    </h2>
                    <span className="shrink-0 text-sm font-bold text-blue-700">
                      {formatRupiah(myItem.estimatedValue)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    Pemilik: {user.name} (Terverifikasi .ac.id)
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
                    Catatan Kondisi Jujur (Kamu)
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700">
                    {myItem.honestNote}
                  </p>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Center Swap Icon */}
        <div className="flex items-center justify-center lg:col-span-1">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-blue-200 bg-blue-50 text-blue-700 shadow-xs">
            <ArrowLeftRight className="h-5 w-5" />
          </div>
        </div>

        {/* Barang Lawan Transaksi */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-lg bg-blue-700 px-2.5 py-1 text-xs font-bold text-white">
                Barang Lawan Transaksi
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-bold ${partnerGrade.badgeClass}`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${partnerGrade.dotClass}`}
                />
                {partnerGrade.label} ({partnerGrade.sublabel})
              </span>
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-100">
              <ProductIllustration item={partnerItem} className="h-36" />
            </div>

            <div>
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-bold text-slate-900">
                  {partnerItem.title}
                </h2>
                <span className="shrink-0 text-sm font-bold text-blue-700">
                  {formatRupiah(partnerItem.estimatedValue)}
                </span>
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1 font-medium text-slate-700">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                  {partnerItem.owner.name}
                </span>
                <span>•</span>
                <span className="inline-flex items-center gap-0.5 font-semibold text-slate-700">
                  <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                  {partnerItem.owner.rating.toFixed(1)}
                </span>
                <span>•</span>
                <span>{partnerItem.owner.prodi}</span>
              </div>
            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-3">
              <p className="text-[11px] font-bold uppercase tracking-wide text-amber-800">
                Catatan Kondisi Jujur (Lawan Transaksi)
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-700">
                {partnerItem.honestNote}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Controls: Barter Plus Cash + COD + Digital Agreement + Chat */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left 7 cols: Barter Plus Cash & COD & Digital Agreement */}
        <div className="space-y-5 lg:col-span-7">
          {/* Barter Plus Cash Toggle Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <Coins className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Barter Plus Cash (Tukar Tambah)
                  </h3>
                  <p className="text-xs text-slate-500">
                    {valueDiff === 0
                      ? 'Estimasi nilai kedua barang sudah seimbang.'
                      : `Selisih estimasi nilai: ${formatRupiah(
                          Math.abs(valueDiff)
                        )}`}
                  </p>
                </div>
              </div>

              <label className="relative inline-flex cursor-pointer items-center">
                <input
                  type="checkbox"
                  disabled={dealStatus !== 'negotiating'}
                  checked={plusCashEnabled}
                  onChange={(e) => setPlusCashEnabled(e.target.checked)}
                  className="peer sr-only"
                />
                <div className="h-6 w-11 rounded-full bg-slate-200 transition peer-checked:bg-blue-700 peer-disabled:opacity-50 after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:transition after:content-[''] peer-checked:after:translate-x-5" />
              </label>
            </div>

            {plusCashEnabled && (
              <div className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Pihak yang Menambah Uang
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      disabled={dealStatus !== 'negotiating'}
                      onClick={() => setCashDirection('me')}
                      className={`rounded-lg border px-2.5 py-2 text-xs font-semibold transition ${
                        cashDirection === 'me'
                          ? 'border-blue-700 bg-blue-700 text-white'
                          : 'border-slate-200 bg-white text-slate-700'
                      }`}
                    >
                      Kamu Menambah
                    </button>
                    <button
                      type="button"
                      disabled={dealStatus !== 'negotiating'}
                      onClick={() => setCashDirection('partner')}
                      className={`rounded-lg border px-2.5 py-2 text-xs font-semibold transition ${
                        cashDirection === 'partner'
                          ? 'border-blue-700 bg-blue-700 text-white'
                          : 'border-slate-200 bg-white text-slate-700'
                      }`}
                    >
                      Lawan Menambah
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="cash-topup"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Nominal Tambahan (Rp)
                  </label>
                  <input
                    id="cash-topup"
                    type="number"
                    min="0"
                    step="5000"
                    disabled={dealStatus !== 'negotiating'}
                    value={cashAmount}
                    onChange={(e) => setCashAmount(Number(e.target.value))}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-900 focus:border-blue-700 focus:outline-none disabled:opacity-60"
                  />
                </div>
              </div>
            )}

            {/* Campus COD Safe Point Selector */}
            <div className="pt-2 border-t border-slate-100">
              <label className="mb-2 flex items-center gap-1.5 text-xs font-bold text-slate-800">
                <MapPin className="h-4 w-4 text-blue-700" />
                Titik Aman COD Kampus (Telkom University Surabaya)
              </label>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {DEAL_SAFE_POINTS.map((point) => {
                  const active = safePoint === point;
                  return (
                    <button
                      key={point}
                      type="button"
                      disabled={dealStatus !== 'negotiating'}
                      onClick={() => setSafePoint(point)}
                      className={`rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition ${
                        active
                          ? 'border-blue-700 bg-blue-50 text-blue-700 ring-2 ring-blue-700/15'
                          : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                      } disabled:opacity-70`}
                    >
                      {point}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Transparent Digital Agreement Summary & Action Flow */}
          <div className="rounded-2xl border border-blue-200 bg-blue-50/40 p-5 space-y-4">
            <h3 className="text-sm font-bold text-slate-900">
              Ringkasan Kesepakatan Digital
            </h3>

            <dl className="grid grid-cols-1 gap-2.5 text-xs sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-3">
                <dt className="text-slate-500">Barang Kamu</dt>
                <dd className="mt-0.5 font-bold text-slate-900">
                  {myItem?.title || '-'} ({myGrade.label})
                </dd>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3">
                <dt className="text-slate-500">Barang Lawan</dt>
                <dd className="mt-0.5 font-bold text-slate-900">
                  {partnerItem.title} ({partnerGrade.label})
                </dd>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3">
                <dt className="text-slate-500">Skema Nilai</dt>
                <dd className="mt-0.5 font-bold text-blue-700">
                  {plusCashEnabled && Number(cashAmount) > 0
                    ? `Barter + ${formatRupiah(cashAmount)} (${
                        cashDirection === 'me'
                          ? 'Kamu tambah'
                          : `${partnerItem.owner.name} tambah`
                      })`
                    : 'Barter Murni (0-Cash)'}
                </dd>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3">
                <dt className="text-slate-500">Lokasi COD Aman</dt>
                <dd className="mt-0.5 font-bold text-emerald-700">
                  {safePoint}
                </dd>
              </div>
            </dl>

            {/* Step Action Buttons */}
            <div className="flex flex-col gap-2.5 sm:flex-row">
              {dealStatus === 'negotiating' && (
                <button
                  type="button"
                  onClick={handleLockDeal}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-blue-800"
                >
                  <Lock className="h-4 w-4" />
                  Kunci Kesepakatan
                </button>
              )}

              {dealStatus === 'locked' && (
                <button
                  type="button"
                  onClick={() => setIsRatingOpen(true)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Konfirmasi Serah Terima
                </button>
              )}

              {dealStatus === 'completed' && (
                <div className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-3 text-sm font-bold text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" />
                  Transaksi Barter Selesai &amp; Reputasi Diperbarui!
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right 5 cols: Interactive Negotiation Chat Box */}
        <div className="flex flex-col rounded-2xl border border-slate-200 bg-white shadow-xs lg:col-span-5">
          <div className="border-b border-slate-100 px-4 py-3.5">
            <h3 className="text-sm font-bold text-slate-900">
              Chat Negosiasi Cepat
            </h3>
            <p className="text-[11px] text-slate-500">
              Dengan {partnerItem.owner.name} • Terverifikasi .ac.id
            </p>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4 max-h-80 min-h-[240px] bg-slate-50/50">
            {messages.map((msg) => {
              if (msg.sender === 'system') {
                return (
                  <div
                    key={msg.id}
                    className="flex items-start gap-2 rounded-xl border border-blue-200 bg-blue-50 px-3 py-2 text-[11px] font-medium text-blue-800"
                  >
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    <span>{msg.text}</span>
                  </div>
                );
              }
              const isMe = msg.sender === 'me';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    isMe ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed ${
                      isMe
                        ? 'rounded-br-xs bg-blue-700 text-white'
                        : 'rounded-bl-xs border border-slate-200 bg-white text-slate-800'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="mt-1 text-[10px] text-slate-400">
                    {msg.time}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Quick Reply Chips */}
          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto border-t border-slate-100 px-3 py-2">
            {QUICK_REPLIES.map((reply) => (
              <button
                key={reply}
                type="button"
                onClick={() => handleSendMessage(reply)}
                className="shrink-0 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
              >
                {reply}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2 border-t border-slate-100 p-3"
          >
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Tulis pesan negosiasi..."
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:border-blue-700 focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Kirim pesan"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-700 text-white transition hover:bg-blue-800"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>

      {/* Post-barter 2-way Rating Modal */}
      <RatingModal
        isOpen={isRatingOpen}
        partnerName={partnerItem.owner.name}
        partnerItemTitle={partnerItem.title}
        onClose={() => setIsRatingOpen(false)}
        onSubmitRating={handleRatingSubmit}
      />
    </section>
  );
}
