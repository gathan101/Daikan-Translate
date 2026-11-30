export const faqCategories = [
  { id: 'umum', label: 'Umum' },
  { id: 'privasi', label: 'Privasi & Gemini API' },
  { id: 'lisensi', label: 'Lisensi & pembayaran' },
  { id: 'teknis', label: 'Instalasi & penggunaan' },
]

export const faqs = [
  {
    cat: 'umum',
    q: 'DaikanTL ini buat apa, sih?',
    a: 'Buat nerjemahin halaman manga Jepang ke Bahasa Indonesia. Balon dideteksi otomatis, teksnya dibaca dan diterjemahkan Gemini, lalu ditulis ulang ke dalam balon.',
  },
  {
    cat: 'umum',
    q: 'Versi Free bedanya apa sama Pro?',
    a: 'Free bisa dipakai buat semua alur dasar, tapi dibatasi 10 halaman per sesi dan export PNG. Pro membuka batch satu chapter, format JPEG/WebP, dan prompt custom.',
  },
  {
    cat: 'privasi',
    q: 'Gambarku dikirim ke server kalian?',
    a: 'Nggak. Deteksi balon jalan di laptop. Yang dikirim ke Gemini cuma potongan kecil balonnya, dan itu langsung dari laptopmu ke Google, bukan lewat server kami.',
  },
  {
    cat: 'privasi',
    q: 'API key Gemini itu apa? Harus bayar?',
    a: 'Kunci untuk memakai Gemini milik Google. Bisa dibuat gratis di Google AI Studio, dan untuk pemakaian wajar biasanya cukup di kuota gratisnya.',
  },
  {
    cat: 'lisensi',
    q: 'Perlu langganan bulanan?',
    a: 'Pro dibeli per 1 atau 3 bulan, tapi nggak diperpanjang otomatis. Kalau masa aktif habis, tinggal beli lagi kalau masih mau pakai.',
  },
  {
    cat: 'lisensi',
    q: 'Lisensinya dikirim ke mana?',
    a: 'Ke email yang kamu isi waktu checkout. Key-nya juga langsung tampil di halaman setelah bayar, jadi bisa langsung disalin.',
  },
  {
    cat: 'lisensi',
    q: 'Bisa refund nggak?',
    a: 'Karena harganya kecil dan lisensi langsung aktif, kami nggak menyediakan refund. Sarannya, coba versi Free dulu sebelum beli.',
  },
  {
    cat: 'teknis',
    q: 'Kenapa baru ada versi Windows?',
    a: 'Sejauh ini yang diuji baru Windows 10/11. Versi lain nyusul kalau sudah sempat dites dengan benar.',
  },
  {
    cat: 'teknis',
    q: 'Ganti laptop, lisensinya hilang?',
    a: 'Nggak. Key tetap berlaku sampai masa aktifnya habis. Tinggal aktifkan lagi di laptop yang baru.',
  },
]
