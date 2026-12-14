import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Sparkles, X } from 'lucide-react';
import {
  DEFAULT_USER,
  GRADE_INFO,
  INITIAL_COMPLETED_DEALS,
  INITIAL_LISTINGS,
  INITIAL_MY_ITEMS,
  INITIAL_WISHLIST,
  formatRupiah,
  getInitials,
} from './data/mockData';
import Navbar from './components/Navbar';
import SmartMatchFeed from './components/SmartMatchFeed';
import UploadItemForm from './components/UploadItemForm';
import WishlistPanel from './components/WishlistPanel';
import DealRoom from './components/DealRoom';
import AuthPage from './components/AuthPage';
import ProfileModal from './components/ProfileModal';

const STORAGE_KEYS = {
  listings: 'silih_listings_v1',
  myItems: 'silih_my_items_v1',
  wishlist: 'silih_wishlist_v1',
  authUser: 'silih_auth_user_v1',
  accounts: 'silih_accounts_v1',
  completedDeals: 'silih_completed_deals_v1',
};

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState('feed');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const [listings, setListings] = useState(() =>
    loadFromStorage(STORAGE_KEYS.listings, INITIAL_LISTINGS)
  );
  const [myItems, setMyItems] = useState(() =>
    loadFromStorage(STORAGE_KEYS.myItems, INITIAL_MY_ITEMS)
  );
  const [wishlist, setWishlist] = useState(() =>
    loadFromStorage(STORAGE_KEYS.wishlist, INITIAL_WISHLIST)
  );
  const [accounts, setAccounts] = useState(() =>
    loadFromStorage(STORAGE_KEYS.accounts, [])
  );
  const [user, setUser] = useState(() =>
    loadFromStorage(STORAGE_KEYS.authUser, null)
  );
  const [completedDeals, setCompletedDeals] = useState(() =>
    loadFromStorage(STORAGE_KEYS.completedDeals, INITIAL_COMPLETED_DEALS)
  );

  const [activeDealItem, setActiveDealItem] = useState(INITIAL_LISTINGS[1]);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.listings, JSON.stringify(listings));
    } catch {
      // Ignore storage quota errors
    }
  }, [listings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.myItems, JSON.stringify(myItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [myItems]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.accounts, JSON.stringify(accounts));
    } catch {
      // Ignore storage quota errors
    }
  }, [accounts]);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(STORAGE_KEYS.authUser, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_KEYS.authUser);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.completedDeals,
        JSON.stringify(completedDeals)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [completedDeals]);

  const showToast = (title, message, type = 'success') => {
    setToast({ id: Date.now(), title, message, type });
  };

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(timer);
  }, [toast]);

  // Auth handlers
  const handleLogin = ({ identifier, password }) => {
    const q = identifier.toLowerCase();

    // Check built-in demo user (Raka Pratama)
    const isDemoIdentifier =
      q === DEFAULT_USER.email.toLowerCase() ||
      q === 'raka' ||
      q === 'raka pratama' ||
      q === 'raka.pratama';
    if (isDemoIdentifier && password === 'silih123') {
      setUser(DEFAULT_USER);
      setActiveTab('feed');
      showToast(
        `Selamat datang kembali, ${DEFAULT_USER.name}!`,
        'Sesi kampus terverifikasi .ac.id aktif.',
        'success'
      );
      return { ok: true };
    }

    // Check registered accounts in localStorage
    const matched = accounts.find(
      (acc) =>
        (acc.email.toLowerCase() === q ||
          acc.name.toLowerCase() === q ||
          acc.username?.toLowerCase() === q) &&
        acc.password === password
    );

    if (!matched) {
      return {
        ok: false,
        error:
          'Email/Username atau password tidak cocok. Gunakan akun terdaftar atau klik "Masuk Demo Cepat (Raka Pratama)".',
      };
    }

    const { password: _pw, ...safeUser } = matched;
    setUser(safeUser);
    setActiveTab('feed');
    showToast(
      `Selamat datang, ${safeUser.name}!`,
      `Akun ${safeUser.prodi} berhasil masuk.`,
      'success'
    );
    return { ok: true };
  };

  const handleRegister = ({ name, prodi, email, password }) => {
    const exists =
      email.toLowerCase() === DEFAULT_USER.email.toLowerCase() ||
      accounts.some((acc) => acc.email.toLowerCase() === email.toLowerCase());

    if (exists) {
      return {
        ok: false,
        error: 'Email kampus ini sudah terdaftar. Silakan masuk melalui tab Masuk.',
      };
    }

    const newAccount = {
      id: `user-${Date.now()}`,
      name,
      username: email.split('@')[0],
      prodi,
      campus: 'Telkom University Surabaya',
      email,
      password,
      verified: true,
      rating: 5.0,
      ratingCount: 0,
      initials: getInitials(name),
    };

    setAccounts((prev) => [...prev, newAccount]);
    const { password: _pw, ...safeUser } = newAccount;
    setUser(safeUser);
    setActiveTab('feed');
    showToast(
      'Pendaftaran Berhasil!',
      `Akun ${name} (${prodi}) terverifikasi .ac.id dan siap berbarter.`,
      'match'
    );
    return { ok: true };
  };

  const handleDemoLogin = () => {
    setUser(DEFAULT_USER);
    setActiveTab('feed');
    showToast(
      'Masuk Demo Cepat Berhasil',
      `Masuk sebagai ${DEFAULT_USER.name} (${DEFAULT_USER.prodi}).`,
      'success'
    );
  };

  const handleLogout = () => {
    setIsProfileOpen(false);
    setUser(null);
    setActiveTab('feed');
    showToast(
      'Berhasil Keluar',
      'Sesi kamu telah ditutup. Silakan masuk kembali kapan saja.',
      'success'
    );
  };

  // Compute real-time Wishlist matches against active listings
  const matchedAlerts = useMemo(() => {
    const matches = [];
    for (const wish of wishlist) {
      const q = wish.keyword.toLowerCase();
      const minRank = GRADE_INFO[wish.minGrade]?.rank || 1;
      for (const listing of listings) {
        const listingRank = GRADE_INFO[listing.grade]?.rank || 1;
        const textMatch =
          listing.title.toLowerCase().includes(q) ||
          listing.category.toLowerCase().includes(q);
        if (textMatch && listingRank >= minRank) {
          matches.push({ wish, listing });
        }
      }
    }
    return matches;
  }, [wishlist, listings]);

  const handleAddListing = (newItemData) => {
    const newId = `item-${Date.now()}`;
    const createdListing = {
      id: newId,
      ...newItemData,
      matchPercent: 95,
      illustrationKey: 'default',
      owner: {
        name: user.name,
        verified: user.verified,
        rating: user.rating,
        prodi: user.prodi,
      },
      postedAt: 'Baru saja',
    };

    setListings((prev) => [createdListing, ...prev]);
    setMyItems((prev) => [{ ...createdListing, isMine: true }, ...prev]);
    setActiveTab('feed');
    showToast(
      'Barang Berhasil Ditayangkan!',
      `"${createdListing.title}" masuk ke Smart Matching dan 2 mahasiswa kampus berpotensi cocok.`,
      'match'
    );
  };

  const handleAddWishlist = ({ keyword, minGrade }) => {
    const newWish = {
      id: `wish-${Date.now()}`,
      keyword,
      minGrade,
      createdAt: 'Baru saja',
    };
    setWishlist((prev) => [newWish, ...prev]);
    showToast(
      'Wishlist Disimpan',
      `Silih memantau barang "${keyword}" dengan kondisi minimal Grade ${minGrade}.`,
      'success'
    );
  };

  const handleRemoveWishlist = (id) => {
    setWishlist((prev) => prev.filter((w) => w.id !== id));
  };

  const handleProposeBarter = (listing) => {
    setActiveDealItem(listing);
    setActiveTab('deal');
  };

  const handleCompleteDeal = ({
    accuracyRating,
    punctualityRating,
    reviewText,
    partnerItem,
    myItem,
    safePoint,
    plusCashEnabled,
    cashDirection,
    cashAmount,
  }) => {
    const avg = (accuracyRating + punctualityRating) / 2;
    if (user) {
      const nextCount = (user.ratingCount || 0) + 1;
      const nextRating = Number(
        ((user.rating * (user.ratingCount || 0) + avg) / nextCount).toFixed(2)
      );
      const cappedRating = Math.min(5.0, nextRating);

      setUser((prev) =>
        prev
          ? {
              ...prev,
              rating: cappedRating,
              ratingCount: nextCount,
            }
          : prev
      );

      setAccounts((prevAccs) =>
        prevAccs.map((acc) =>
          acc.id === user.id
            ? { ...acc, rating: cappedRating, ratingCount: nextCount }
            : acc
        )
      );
    }

    const cashScheme =
      plusCashEnabled && Number(cashAmount) > 0
        ? `Barter + ${formatRupiah(cashAmount)} (${
            cashDirection === 'me' ? 'Kamu tambah' : `${partnerItem.owner.name} tambah`
          })`
        : 'Barter Murni (0-Cash)';

    const newDealRecord = {
      id: `deal-hist-${Date.now()}`,
      date: new Date().toLocaleString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      myItemTitle: myItem?.title || 'Barang Barter',
      myItemGrade: myItem?.grade || 'A',
      partnerItemTitle: partnerItem.title,
      partnerItemGrade: partnerItem.grade,
      partnerName: partnerItem.owner.name,
      partnerProdi: partnerItem.owner.prodi,
      codLocation: safePoint || partnerItem.codLocation,
      cashScheme,
      accuracyRating,
      punctualityRating,
      reviewNote: reviewText || '',
    };
    setCompletedDeals((prev) => [newDealRecord, ...prev]);

    showToast(
      'Barter Selesai & Reputasi Diperbarui!',
      `Terima kasih! Transaksi "${partnerItem.title}" tercatat di Laporan Transparansi.`,
      'success'
    );
  };

  return (
    <>
      {!user ? (
        <AuthPage
          onLogin={handleLogin}
          onRegister={handleRegister}
          onDemoLogin={handleDemoLogin}
        />
      ) : (
        <div className="min-h-screen bg-white text-slate-900 flex flex-col">
          <Navbar
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            user={user}
            wishlistAlertCount={matchedAlerts.length}
            hasActiveDeal={Boolean(activeDealItem)}
            onOpenProfile={() => setIsProfileOpen(true)}
          />

          <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
            {activeTab === 'feed' && (
              <SmartMatchFeed
                listings={listings}
                searchQuery={searchQuery}
                selectedCategory={selectedCategory}
                onProposeBarter={handleProposeBarter}
                onGoToUpload={() => setActiveTab('upload')}
              />
            )}

            {activeTab === 'upload' && (
              <UploadItemForm onAddListing={handleAddListing} />
            )}

            {activeTab === 'wishlist' && (
              <WishlistPanel
                wishlist={wishlist}
                onAddWishlist={handleAddWishlist}
                onRemoveWishlist={handleRemoveWishlist}
                matchedAlerts={matchedAlerts}
                onInspectMatch={handleProposeBarter}
              />
            )}

            {activeTab === 'deal' && (
              <DealRoom
                partnerItem={activeDealItem}
                myItems={myItems}
                user={user}
                onBackToFeed={() => setActiveTab('feed')}
                onCompleteDeal={handleCompleteDeal}
              />
            )}
          </main>

          <footer className="border-t border-slate-200 bg-slate-50/70 py-5 text-center text-xs text-slate-500">
            <div className="mx-auto max-w-7xl px-4">
              <strong className="text-slate-700">Silih</strong> — Proyek Akhir
              Perancangan Interaksi (HCI) • Ekosistem Barter Mahasiswa Telkom
              University Surabaya
            </div>
          </footer>

          <ProfileModal
            isOpen={isProfileOpen}
            user={user}
            myItems={myItems}
            completedDeals={completedDeals}
            onClose={() => setIsProfileOpen(false)}
            onGoToUpload={() => setActiveTab('upload')}
            onLogout={handleLogout}
          />
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex max-w-sm items-start gap-3 rounded-2xl border border-slate-200 bg-slate-900 p-4 text-white shadow-xl"
        >
          <div
            className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
              toast.type === 'match'
                ? 'bg-blue-600 text-white'
                : 'bg-emerald-500 text-white'
            }`}
          >
            {toast.type === 'match' ? (
              <Sparkles className="h-4 w-4" />
            ) : (
              <CheckCircle2 className="h-4 w-4" />
            )}
          </div>
          <div className="flex-1 text-xs">
            <p className="font-bold text-white">{toast.title}</p>
            <p className="mt-0.5 leading-relaxed text-slate-300">
              {toast.message}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Tutup notifikasi"
            className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </>
  );
}
