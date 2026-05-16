// ── Elemen DOM ──
const popup      = document.getElementById('cookie-popup');
const banner     = document.getElementById('consent-banner');
const acceptBtn  = document.getElementById('accept-btn');
const declineBtn = document.getElementById('decline-btn');
const closeBtn   = document.getElementById('decline-close');
const resetBtn   = document.getElementById('reset-btn');

const STORAGE_KEY = 'cookie_consent_v1';

// ── Helper: Tampilkan Popup ──
function showPopup() {
  popup.classList.remove('hidden');
  popup.classList.add('slide-in');
}

// ── Helper: Sembunyikan Popup ──
function hidePopup() {
  popup.classList.add('hidden');
}

// ── Helper: Tampilkan Banner Notifikasi ──
function showBanner() {
  banner.classList.add('show');
  setTimeout(() => banner.classList.remove('show'), 3000);
}

// ── Helper: Simpan Persetujuan ke localStorage & Cookie ──
function saveConsent(value) {
  // Simpan ke localStorage
  localStorage.setItem(STORAGE_KEY, value);

  // Simpan juga ke Cookie (berlaku 1 tahun)
  document.cookie = `${STORAGE_KEY}=${value}; max-age=${60 * 60 * 24 * 365}; path=/; SameSite=Lax`;
}

// ── Helper: Ambil Status Persetujuan ──
function getConsent() {
  return localStorage.getItem(STORAGE_KEY);
}

// ── Inisialisasi: Cek Persetujuan Saat Halaman Dimuat ──
window.addEventListener('DOMContentLoaded', () => {
  if (!getConsent()) {
    // Tampilkan popup setelah 800ms agar user melihat halaman dulu
    setTimeout(showPopup, 800);
  }
});

// ── Event: Tombol Accept ──
acceptBtn.addEventListener('click', () => {
  saveConsent('accepted');
  hidePopup();
  showBanner();
});

// ── Event: Tombol Decline & Tombol Close (✕) ──
[declineBtn, closeBtn].forEach((btn) => {
  btn.addEventListener('click', () => {
    saveConsent('declined');
    hidePopup();
  });
});

// ── Event: Tekan Escape untuk Menutup Popup ──
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !popup.classList.contains('hidden')) {
    saveConsent('declined');
    hidePopup();
  }
});

// ── Event: Tombol Reset (untuk keperluan testing/development) ──
resetBtn.addEventListener('click', () => {
  // Hapus dari localStorage
  localStorage.removeItem(STORAGE_KEY);

  // Hapus dari Cookie
  document.cookie = `${STORAGE_KEY}=; max-age=0; path=/`;

  // Tampilkan ulang popup dengan animasi
  popup.classList.remove('slide-in');
  void popup.offsetWidth; // Force reflow agar animasi bisa diputar ulang
  showPopup();
});
