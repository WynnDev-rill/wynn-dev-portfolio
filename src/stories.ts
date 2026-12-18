export const stories: Record<string, [string, string, string]> = {
  "my-library": [
    "Perpustakaan digital",
    "Dari 1.100 buku, mana yang sebaiknya dibaca dulu? Saya membagi koleksi menjadi tujuh jalur baca. Pembaca bisa menelusuri satu bidang, menyimpan buku, lalu kembali ke daftar pribadi.",
    "Saya memisahkan cara aplikasi menangani sampul dan percakapan. Android menyimpan sampul dalam format WebP agar tidak perlu mengunduhnya berulang kali. Pertanyaan tentang buku diproses di server melalui AI SDK.",
  ],
  memocard: [
    "Kartu belajar",
    "Saat sebuah kartu sulit diingat, melihat jawabannya lagi beberapa detik kemudian bisa memberi kesan bahwa kita sudah hafal. Di MemoCard, tombol Lupa mengirim kartu ke belakang antrean agar ada jeda sebelum percobaan berikutnya.",
    "Batas belajar harian baru dihitung setelah aplikasi selesai membaca data lokal. Urutan ini mencegah sesi baru dimulai dengan hitungan kosong saat pengguna membuka kembali aplikasi. Supabase menangani sinkronisasi progres antarperangkat.",
  ],
  "aster-journal": [
    "Jurnal pribadi",
    "Catatan sering dimulai dari satu kalimat yang belum selesai. Saya membuat editor yang menyimpan draf secara otomatis. Saat ingin menemukannya lagi, pengguna bisa mencari berdasarkan folder atau tanggal.",
    "Saya menggunakan Expo dan React Native untuk aplikasi utama. Penguncian memakai PIN atau autentikasi biometrik. Pengguna bisa menyimpan cadangan lokal atau mengaktifkan Google Drive. Demo web memperlihatkan versi pendampingnya.",
  ],
  "shufflefit-pro": [
    "Pemandu latihan",
    "Satu latihan bisa terdiri dari beberapa set. Kalau pengguna baru menyelesaikan dua dari tiga set, kemajuannya tetap perlu terlihat. Saya menjadikan setiap set bagian dari perhitungan progres harian.",
    "Pengguna memilih target dan area tubuh sebelum aplikasi menyusun latihan. Progres tersinkron melalui Supabase. Saya memisahkan pembaruan web dari rilis Android agar perubahan tampilan bisa sampai ke pengguna tanpa instal ulang.",
  ],
  habitverse: [
    "Pelacak kebiasaan",
    "Saya ingin pengguna bisa melihat waktu yang sudah mereka investasikan dalam satu kebiasaan. Setiap siklus 24 jam menghasilkan sebuah planet. Kumpulan planet itu menjadi riwayat yang bisa dijelajahi.",
    "Posisi planet dihitung secara konsisten agar pengguna bisa mengenali susunan yang sama ketika kembali. Saat galaksi diperbesar, aplikasi menyesuaikan detail dan melewatkan objek di luar layar untuk mengurangi beban gambar.",
  ],
  flowly: [
    "Latihan perhatian",
    "Penghitung mundur bisa membuat latihan mengamati lingkungan terasa seperti ujian. Saya menghilangkan batas waktu dan menyusun tiga misi harian yang mengajak pengguna melihat, menyadari, lalu mengingat.",
    "Saya membangun alurnya dengan React dan mengemasnya untuk Android melalui Capacitor. Peta perjalanan menyimpan konteks antarhari sehingga pengguna bisa meninjau kembali latihan yang sudah diselesaikan.",
  ],
};
