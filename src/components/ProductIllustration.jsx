import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Keyboard,
  Mouse,
  LampDesk,
  Tablet,
  Layers,
  Shirt,
  Backpack,
  Calculator,
  Laptop,
  Package,
} from 'lucide-react';
import { INITIAL_LISTINGS, INITIAL_MY_ITEMS } from '../data/mockData';

const ILLUSTRATION_STYLES = {
  book: {
    bg: 'from-blue-50 to-indigo-50',
    iconBg: 'bg-blue-100 text-blue-700',
    Icon: BookOpen,
    accent: 'border-blue-200',
  },
  keyboard: {
    bg: 'from-slate-100 to-blue-50',
    iconBg: 'bg-slate-800 text-white',
    Icon: Keyboard,
    accent: 'border-slate-200',
  },
  mouse: {
    bg: 'from-emerald-50 to-teal-50',
    iconBg: 'bg-emerald-100 text-emerald-700',
    Icon: Mouse,
    accent: 'border-emerald-200',
  },
  lamp: {
    bg: 'from-amber-50 to-orange-50',
    iconBg: 'bg-amber-100 text-amber-700',
    Icon: LampDesk,
    accent: 'border-amber-200',
  },
  tablet: {
    bg: 'from-indigo-50 to-slate-100',
    iconBg: 'bg-indigo-100 text-indigo-700',
    Icon: Tablet,
    accent: 'border-indigo-200',
  },
  shelf: {
    bg: 'from-stone-100 to-amber-50',
    iconBg: 'bg-amber-100 text-amber-800',
    Icon: Layers,
    accent: 'border-amber-200',
  },
  hoodie: {
    bg: 'from-rose-50 to-slate-100',
    iconBg: 'bg-rose-100 text-rose-700',
    Icon: Shirt,
    accent: 'border-rose-200',
  },
  backpack: {
    bg: 'from-slate-100 to-zinc-100',
    iconBg: 'bg-slate-200 text-slate-700',
    Icon: Backpack,
    accent: 'border-slate-200',
  },
  calculator: {
    bg: 'from-cyan-50 to-blue-50',
    iconBg: 'bg-cyan-100 text-cyan-800',
    Icon: Calculator,
    accent: 'border-cyan-200',
  },
  stand: {
    bg: 'from-slate-50 to-blue-50',
    iconBg: 'bg-blue-100 text-blue-700',
    Icon: Laptop,
    accent: 'border-blue-200',
  },
  default: {
    bg: 'from-slate-50 to-slate-100',
    iconBg: 'bg-slate-200 text-slate-700',
    Icon: Package,
    accent: 'border-slate-200',
  },
};

const DEFAULT_IMAGES_BY_ID = new Map(
  [...INITIAL_LISTINGS, ...INITIAL_MY_ITEMS]
    .filter((entry) => entry.image)
    .map((entry) => [entry.id, entry.image])
);

export default function ProductIllustration({ item, className = 'h-44' }) {
  const uploadedPhoto = item?.photos?.find((p) => p?.url)?.url;
  const imageSrc =
    uploadedPhoto || item?.image || DEFAULT_IMAGES_BY_ID.get(item?.id) || null;

  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [imageSrc]);

  if (imageSrc && !imgError) {
    return (
      <div className={`relative w-full overflow-hidden bg-slate-50 ${className}`}>
        <img
          src={imageSrc}
          alt={item?.title || 'Foto produk'}
          onError={() => setImgError(true)}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  const style =
    ILLUSTRATION_STYLES[item?.illustrationKey] || ILLUSTRATION_STYLES.default;
  const Icon = style.Icon;

  return (
    <div
      className={`relative flex w-full items-center justify-center overflow-hidden bg-gradient-to-br ${style.bg} ${className}`}
    >
      {/* Subtle geometric studio grid */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, #94a3b8 1px, transparent 0)',
          backgroundSize: '18px 18px',
        }}
      />
      <div
        className={`relative z-10 flex h-20 w-20 items-center justify-center rounded-2xl border shadow-sm transition-transform duration-300 group-hover:scale-105 ${style.iconBg} ${style.accent}`}
      >
        <Icon className="h-10 w-10" strokeWidth={1.75} />
      </div>
    </div>
  );
}
