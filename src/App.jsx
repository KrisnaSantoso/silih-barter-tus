import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Sparkles, X } from 'lucide-react';
import {
  DEFAULT_USER,
  GRADE_INFO,
  INITIAL_LISTINGS,
  INITIAL_MY_ITEMS,
  INITIAL_WISHLIST,
} from './data/mockData';
import Navbar from './components/Navbar';
import SmartMatchFeed from './components/SmartMatchFeed';
import UploadItemForm from './components/UploadItemForm';
import WishlistPanel from './components/WishlistPanel';
import DealRoom from './components/DealRoom';

const STORAGE_KEYS = {
  listings: 'silih_listings_v1',
  myItems: 'silih_my_items_v1',
  wishlist: 'silih_wishlist_v1',
  user: 'silih_user_v1',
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

  const [listings, setListings] = useState(() =>
    loadFromStorage(STORAGE_KEYS.listings, INITIAL_LISTINGS)
  );
  const [myItems, setMyItems] = useState(() =>
    loadFromStorage(STORAGE_KEYS.myItems, INITIAL_MY_ITEMS)
  );
  const [wishlist, setWishlist] = useState(() =>
    loadFromStorage(STORAGE_KEYS.wishlist, INITIAL_WISHLIST)
  );
  const [user, setUser] = useState(() =>
    loadFromStorage(STORAGE_KEYS.user, DEFAULT_USER)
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
      localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
    } catch {
      // Ignore storage quota errors
    }
  }, [user]);

  const showToast = (title, message, type = 'success') => {
    setToast({ id: Date.now(), title, message, type });
  };

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(timer);
  }, [toast]);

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

  const handleCompleteDeal = ({ accuracyRating, punctualityRating, partnerItem }) => {
    const avg = (accuracyRating + punctualityRating) / 2;
    setUser((prev) => {
      const nextCount = prev.ratingCount + 1;
      const nextRating = Number(
        ((prev.rating * prev.ratingCount + avg) / nextCount).toFixed(2)
      );
      return {
        ...prev,
        rating: Math.min(5.0, nextRating),
        ratingCount: nextCount,
      };
    });

    showToast(
      'Barter Selesai & Reputasi Diperbarui!',
      `Terima kasih! Penilaian untuk transaksi "${partnerItem.title}" telah tercatat.`,
      'success'
    );
  };

  return (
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
    </div>
  );
}
