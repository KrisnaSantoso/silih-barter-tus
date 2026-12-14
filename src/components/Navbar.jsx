import React from 'react';
import {
  ArrowLeftRight,
  Search,
  Sparkles,
  PlusCircle,
  Bell,
  Handshake,
  ShieldCheck,
  Star,
  X,
  ChevronDown,
} from 'lucide-react';
import { CATEGORIES } from '../data/mockData';

export default function Navbar({
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  user,
  wishlistAlertCount,
  hasActiveDeal,
  onOpenProfile,
}) {
  const navItems = [
    { id: 'feed', label: 'Smart Match', icon: Sparkles },
    { id: 'upload', label: 'Unggah Barang', icon: PlusCircle },
    {
      id: 'wishlist',
      label: 'Wishlist',
      icon: Bell,
      badge: wishlistAlertCount > 0 ? wishlistAlertCount : null,
    },
    {
      id: 'deal',
      label: 'Deal Room',
      icon: Handshake,
      dot: hasActiveDeal,
    },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Row: Brand, Search, Profile */}
        <div className="flex h-16 items-center justify-between gap-3">
          {/* Brand Logo with Tagline Tooltip */}
          <div className="group relative flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setActiveTab('feed')}
              className="flex items-center gap-2.5 text-left focus:outline-none"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-700 text-white shadow-sm">
                <ArrowLeftRight className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-lg font-extrabold tracking-tight text-slate-900">
                    Silih
                  </span>
                  <span className="hidden rounded-md bg-blue-50 px-1.5 py-0.5 text-[10px] font-semibold text-blue-700 sm:inline-block">
                    TUS
                  </span>
                </div>
                <p className="hidden text-[11px] font-medium text-slate-500 sm:block">
                  Barter Kampus Terkurasi
                </p>
              </div>
            </button>

            {/* Tagline Tooltip */}
            <div className="pointer-events-none absolute left-0 top-full z-50 mt-2 hidden w-72 rounded-xl border border-slate-200 bg-slate-900 p-3 text-xs text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 sm:block">
              <p className="font-semibold text-blue-300">
                Silih — Telkom University Surabaya
              </p>
              <p className="mt-1 leading-relaxed text-slate-300">
                Marketplace barter tanpa uang tunai &amp; tukar tambah aman
                khusus mahasiswa terverifikasi .ac.id.
              </p>
            </div>
          </div>

          {/* Live Search Bar */}
          <div className="relative max-w-md flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (activeTab !== 'feed') setActiveTab('feed');
              }}
              placeholder="Cari buku, keyboard, perlengkapan kos..."
              aria-label="Cari barang barter"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-8 text-sm text-slate-900 placeholder-slate-400 transition focus:border-blue-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-700/15"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Hapus pencarian"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-slate-400 hover:bg-slate-200 hover:text-slate-700"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Student Profile Pill (Clickable) */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenProfile}
              aria-label="Buka profil pengguna"
              className="flex cursor-pointer items-center gap-2.5 rounded-full border border-slate-200 bg-white py-1 pl-1.5 pr-3 shadow-xs transition hover:border-blue-300 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-700 text-xs font-bold text-white">
                {user.initials}
              </div>
              <div className="hidden text-left md:block">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-semibold text-slate-900">
                    {user.name}
                  </span>
                  <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700 border border-emerald-200">
                    <ShieldCheck className="h-3 w-3" />
                    Terverifikasi .ac.id
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                  <span>{user.prodi}</span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-0.5 font-semibold text-slate-700">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    {user.rating.toFixed(1)}/5.0
                  </span>
                </div>
              </div>
              {/* Compact mobile rating */}
              <div className="flex items-center gap-1 md:hidden">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                <span className="text-xs font-bold text-slate-800">
                  {user.rating.toFixed(1)}
                </span>
              </div>
              <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center justify-between gap-4 border-t border-slate-100 py-2">
          <nav
            aria-label="Navigasi utama"
            className="no-scrollbar flex items-center gap-1 overflow-x-auto"
          >
            {navItems.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex shrink-0 items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-blue-700 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                  {tab.badge && (
                    <span
                      className={`ml-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-bold ${
                        isActive
                          ? 'bg-amber-400 text-slate-900'
                          : 'bg-amber-500 text-white'
                      }`}
                    >
                      {tab.badge}
                    </span>
                  )}
                  {tab.dot && !tab.badge && (
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isActive ? 'bg-emerald-300' : 'bg-emerald-500'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="hidden items-center gap-1.5 text-xs text-slate-500 lg:flex">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>Kampus Aktif: Telkom University Surabaya</span>
          </div>
        </div>

        {/* Category Filter Chips (Visible on Smart Match Feed) */}
        {activeTab === 'feed' && (
          <div className="no-scrollbar flex items-center gap-2 border-t border-slate-100 py-2.5 overflow-x-auto">
            <span className="shrink-0 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Kategori:
            </span>
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`shrink-0 rounded-full border px-3.5 py-1 text-xs font-semibold transition ${
                    active
                      ? 'border-blue-700 bg-blue-50 text-blue-700'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </header>
  );
}
