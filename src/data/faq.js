export const faqCategories = [
  { id: 'umum', label: 'Umum' },
  { id: 'privasi', label: 'Privasi & API key' },
  { id: 'lisensi', label: 'Lisensi & pembayaran' },
  { id: 'teknis', label: 'Instalasi & penggunaan' },
]

export const faqs = [
  {
    cat: 'umum',
    q: 'DaikanTL ini buat apa, sih?',
    a: 'Buat nerjemahin halaman manga Jepang ke Bahasa Indonesia. Bubble text dideteksi otomatis, teksnya dibaca dan diterjemahkan AI, lalu ditulis ulang ke dalam bubble text.',
  },
  {
    cat: 'umum',
    q: 'Versi Free bedanya apa sama Pro?',
    a: 'Free bisa dipakai buat semua alur dasar, tapi dibatasi 10 halaman per sesi dan export PNG. Pro membuka batch satu chapter, format JPEG/WebP, dan prompt custom.',
  },
  {
    cat: 'privasi',
    q: 'Gambarku dikirim ke server kalian?',
    a: 'Nggak. Deteksi bubble text jalan di laptop. Yang dikirim keluar cuma potongan kecil bubble text-nya, langsung dari laptopmu ke layanan AI, bukan lewat server kami.',
  },
  {
    cat: 'privasi',
    q: 'API key itu apa? Harus bayar?',
    a: 'Key AI-nya. DaikanTL pakai Gemini, dan key-nya bisa dibuat gratis di Google AI Studio — untuk pemakaian wajar biasanya cukup di kuota gratisnya.',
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
    a: 'Nggak. Key tetap berlaku sampai masa aktifnya habis. Cukup pakai key yang sama di laptop baru.',
  },
]
