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
    a: 'Free bisa deteksi, terjemah per halaman (Single Page), edit teks, dan export PNG/JPEG/WebP tanpa batas halaman. Pro buka mode Multi-Page (banyak halaman sekaligus) dan export semua halaman ke satu file ZIP.',
  },
  {
    cat: 'privasi',
    q: 'Gambarku dikirim ke server kalian?',
    a: 'Nggak. Deteksi bubble text jalan di laptop. Yang dikirim keluar cuma potongan kecil bubble text-nya, langsung dari laptopmu ke layanan AI, bukan lewat server kami.',
  },
  {
    cat: 'privasi',
    q: 'API key itu apa? Harus bayar?',
    a: 'DaikanTL mendukung Gemini (bisa pakai kuota gratis dari Google AI Studio), OpenAI, dan provider Custom yang kompatibel dengan API OpenAI (misalnya OpenRouter, Groq, LM Studio, atau Ollama). Key disimpan di perangkatmu, dan untuk server lokal key-nya opsional.',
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
    a: 'Nggak ada refund. Lisensinya aktif langsung setelah dibayar, jadi kalau ragu, pakai versi Free dulu. Fiturnya sudah cukup buat nyoba.',
  },
  {
    cat: 'teknis',
    q: 'Kenapa baru ada versi Windows?',
    a: 'Yang sudah dites baru Windows 10/11. Platform lain nyusul, tapi belum ada tanggalnya.',
  },
  {
    cat: 'teknis',
    q: 'Ganti laptop, lisensinya hilang?',
    a: 'Nggak. Key tetap berlaku sampai masa aktifnya habis. Cukup pakai key yang sama di laptop baru.',
  },
]
