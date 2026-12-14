import React, { useState } from 'react';
import {
  ArrowLeftRight,
  Eye,
  EyeOff,
  ShieldCheck,
  Sparkles,
  MapPin,
  AlertCircle,
  LogIn,
  UserPlus,
  Zap,
} from 'lucide-react';
import { PRODI_OPTIONS } from '../data/mockData';

export default function AuthPage({ onLogin, onRegister, onDemoLogin }) {
  const [mode, setMode] = useState('login'); // 'login' | 'register'

  // Login state
  const [identifier, setIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPw, setShowLoginPw] = useState(false);

  // Register state
  const [fullName, setFullName] = useState('');
  const [prodi, setProdi] = useState('S1 Sistem Informasi');
  const [campusEmail, setCampusEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [showRegisterPw, setShowRegisterPw] = useState(false);

  const [errorMsg, setErrorMsg] = useState('');

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setErrorMsg('');
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanId = identifier.trim();
    if (!cleanId) {
      setErrorMsg('Masukkan Email Kampus (.ac.id) atau Username terlebih dahulu.');
      return;
    }
    if (!loginPassword) {
      setErrorMsg('Masukkan password akun kamu.');
      return;
    }

    const result = onLogin({
      identifier: cleanId,
      password: loginPassword,
    });

    if (!result.ok) {
      setErrorMsg(result.error);
    }
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanName = fullName.trim();
    const cleanProdi = prodi.trim();
    const cleanEmail = campusEmail.trim().toLowerCase();

    if (cleanName.length < 2) {
      setErrorMsg('Nama lengkap minimal terdiri dari 2 karakter.');
      return;
    }
    if (cleanProdi.length < 2) {
      setErrorMsg('Program Studi wajib diisi.');
      return;
    }
    if (!cleanEmail.includes('@') || !cleanEmail.endsWith('.ac.id')) {
      setErrorMsg(
        'Gunakan email resmi kampus yang berakhiran .ac.id (contoh: nama@student.telkomuniversity.ac.id).'
      );
      return;
    }
    if (registerPassword.length < 6) {
      setErrorMsg('Password minimal 6 karakter.');
      return;
    }

    const result = onRegister({
      name: cleanName,
      prodi: cleanProdi,
      email: cleanEmail,
      password: registerPassword,
    });

    if (!result.ok) {
      setErrorMsg(result.error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col justify-between">
      {/* Minimal Top Bar */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-700 text-white shadow-xs">
              <ArrowLeftRight className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-lg font-extrabold tracking-tight text-slate-900">
                  Silih
                </span>
                <span className="rounded-md bg-blue-50 px-1.5 py-0.5 text-[10px] font-bold text-blue-700">
                  TUS
                </span>
              </div>
              <p className="text-[11px] font-medium text-slate-500">
                Barter Kampus Terkurasi
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            <ShieldCheck className="h-3.5 w-3.5" />
            Khusus Mahasiswa .ac.id
          </span>
        </div>
      </header>

      {/* Main Auth Grid */}
      <main className="mx-auto flex w-full max-w-6xl flex-1 items-center px-4 py-8 sm:px-6 lg:py-12">
        <div className="grid w-full grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left Hero / HCI Value Prop */}
          <div className="space-y-6 lg:col-span-6">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
              <Sparkles className="h-3.5 w-3.5" />
              Telkom University Surabaya • Final Project HCI
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Tukar Barang Kampus Lebih Jujur, Cerdas, dan Aman.
            </h1>

            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              <strong>Silih</strong> membantu mahasiswa Telkom University Surabaya
              melakukan barter tanpa uang tunai maupun{' '}
              <em>Barter Plus Cash</em> dengan verifikasi kondisi 4 sudut foto
              dan titik temu aman di area kampus.
            </p>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1">
              <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-xs font-bold text-slate-900">
                    Akun Terverifikasi .ac.id
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Hanya mahasiswa aktif dengan domain kampus resmi yang dapat
                    bertransaksi.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-xs font-bold text-slate-900">
                    Smart Matching &amp; Wishlist Alert
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Otomatis mencocokkan barang yang kamu cari tanpa perlu
                    scroll grup medsos.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-xs font-bold text-slate-900">
                    COD Aman &amp; Laporan Transparansi
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Serah terima di Pos Satpam, Perpustakaan, atau Kantin Utama
                    dengan rating 2-arah.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Auth Card */}
          <div className="lg:col-span-6">
            <div className="mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              {/* Tabs: Masuk | Daftar Akun */}
              <div className="grid grid-cols-2 border-b border-slate-200 bg-slate-50/70 p-1.5">
                <button
                  type="button"
                  onClick={() => switchMode('login')}
                  className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-bold transition ${
                    mode === 'login'
                      ? 'bg-white text-blue-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <LogIn className="h-4 w-4" />
                  Masuk
                </button>
                <button
                  type="button"
                  onClick={() => switchMode('register')}
                  className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-bold transition ${
                    mode === 'register'
                      ? 'bg-white text-blue-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <UserPlus className="h-4 w-4" />
                  Daftar Akun
                </button>
              </div>

              <div className="p-6 space-y-5">
                {/* Error Feedback */}
                {errorMsg && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {mode === 'login' ? (
                  <form onSubmit={handleLoginSubmit} className="space-y-4">
                    <div>
                      <h2 className="text-lg font-bold text-slate-900">
                        Masuk ke Akun Silih
                      </h2>
                      <p className="mt-0.5 text-xs text-slate-500">
                        Gunakan Email Kampus (.ac.id) atau username terdaftar.
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="login-identifier"
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
                      >
                        Email Kampus (.ac.id) atau Username
                      </label>
                      <input
                        id="login-identifier"
                        type="text"
                        value={identifier}
                        onChange={(e) => setIdentifier(e.target.value)}
                        placeholder="raka.pratama@student.telkomuniversity.ac.id"
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="login-password"
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
                      >
                        Password
                      </label>
                      <div className="relative">
                        <input
                          id="login-password"
                          type={showLoginPw ? 'text' : 'password'}
                          value={loginPassword}
                          onChange={(e) => setLoginPassword(e.target.value)}
                          placeholder="Masukkan password kamu"
                          className="w-full rounded-xl border border-slate-200 py-2.5 pl-3.5 pr-10 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
                        />
                        <button
                          type="button"
                          onClick={() => setShowLoginPw((prev) => !prev)}
                          aria-label={
                            showLoginPw
                              ? 'Sembunyikan password'
                              : 'Tampilkan password'
                          }
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                        >
                          {showLoginPw ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-blue-800"
                    >
                      <LogIn className="h-4 w-4" />
                      Masuk
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
                    <div>
                      <h2 className="text-lg font-bold text-slate-900">
                        Daftar Akun Mahasiswa
                      </h2>
                      <p className="mt-0.5 text-xs text-slate-500">
                        Verifikasi instan khusus domain email kampus{' '}
                        <code className="font-mono text-slate-700">.ac.id</code>.
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="reg-name"
                        className="mb-1 block text-xs font-semibold text-slate-700"
                      >
                        Nama Lengkap <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="reg-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Contoh: Nadya Larasati"
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="reg-prodi"
                        className="mb-1 block text-xs font-semibold text-slate-700"
                      >
                        Program Studi <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="reg-prodi"
                        type="text"
                        list="prodi-suggestions"
                        value={prodi}
                        onChange={(e) => setProdi(e.target.value)}
                        placeholder="Contoh: S1 Sistem Informasi"
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
                      />
                      <datalist id="prodi-suggestions">
                        {PRODI_OPTIONS.map((p) => (
                          <option key={p} value={p} />
                        ))}
                      </datalist>
                    </div>

                    <div>
                      <label
                        htmlFor="reg-email"
                        className="mb-1 block text-xs font-semibold text-slate-700"
                      >
                        Email Kampus (.ac.id){' '}
                        <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="reg-email"
                        type="email"
                        value={campusEmail}
                        onChange={(e) => setCampusEmail(e.target.value)}
                        placeholder="nama@student.telkomuniversity.ac.id"
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="reg-password"
                        className="mb-1 block text-xs font-semibold text-slate-700"
                      >
                        Password (min. 6 karakter){' '}
                        <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative">
                        <input
                          id="reg-password"
                          type={showRegisterPw ? 'text' : 'password'}
                          value={registerPassword}
                          onChange={(e) => setRegisterPassword(e.target.value)}
                          placeholder="Minimal 6 karakter"
                          className="w-full rounded-xl border border-slate-200 py-2 pl-3.5 pr-10 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
                        />
                        <button
                          type="button"
                          onClick={() => setShowRegisterPw((prev) => !prev)}
                          aria-label={
                            showRegisterPw
                              ? 'Sembunyikan password'
                              : 'Tampilkan password'
                          }
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                        >
                          {showRegisterPw ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-blue-800"
                    >
                      <UserPlus className="h-4 w-4" />
                      Daftar &amp; Masuk
                    </button>
                  </form>
                )}

                {/* Quick Demo Divider & CTA */}
                <div className="relative py-1">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-200" />
                  </div>
                  <div className="relative flex justify-center text-[11px] font-semibold uppercase tracking-wider">
                    <span className="bg-white px-2.5 text-slate-400">
                      Akses Penguji / Dosen
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onDemoLogin}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-bold text-emerald-800 transition hover:bg-emerald-100"
                >
                  <Zap className="h-4 w-4 text-emerald-600" />
                  Masuk Demo Cepat (Raka Pratama)
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white py-4 text-center text-xs text-slate-500">
        <strong className="text-slate-700">Silih</strong> — Proyek Akhir
        Perancangan Interaksi (HCI) • S1 Sistem Informasi Telkom University
        Surabaya
      </footer>
    </div>
  );
}
