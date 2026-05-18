import {
  ArrowRight,
  Baby,
  BadgeCheck,
  Building2,
  Check,
  ChevronDown,
  Clock3,
  MapPin,
  MessageCircle,
  PackageCheck,
  Phone,
  Shirt,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
  WashingMachine,
} from 'lucide-react'
import { divIcon } from 'leaflet'
import { MapContainer, Marker, Popup, TileLayer, ZoomControl } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import './App.css'

const navItems = [
  ['Tentang', '#tentang'],
  ['Layanan', '#layanan'],
  ['Harga', '#harga'],
  ['Area', '#area'],
  ['Kontak', '#kontak'],
]

const stats = [
  ['8+', 'tahun melayani'],
  ['24 jam', 'estimasi reguler'],
  ['4.9/5', 'rating pelanggan'],
  ['6 area', 'jemput antar'],
]

const services = [
  {
    icon: WashingMachine,
    title: 'Laundry Kiloan',
    text: 'Cuci, kering, lipat, dan setrika untuk pakaian harian keluarga atau kos.',
  },
  {
    icon: Shirt,
    title: 'Laundry Satuan',
    text: 'Perawatan khusus untuk jas, gaun, batik, kebaya, dan pakaian premium.',
  },
  {
    icon: Baby,
    title: 'Perlengkapan Bayi',
    text: 'Deterjen lembut, proses higienis, dan pemisahan cucian untuk si kecil.',
  },
  {
    icon: Sparkles,
    title: 'Karpet & Gordyn',
    text: 'Pembersihan tekstil besar agar bebas debu, bau apek, dan noda membandel.',
  },
  {
    icon: ShieldCheck,
    title: 'Dry Cleaning',
    text: 'Solusi aman untuk bahan sensitif yang butuh penanganan tanpa air berlebih.',
  },
  {
    icon: PackageCheck,
    title: 'Sepatu & Boneka',
    text: 'Cuci detail untuk benda favorit yang sering dipakai dan mudah menyimpan bau.',
  },
]

const process = [
  ['Booking', 'Kirim alamat, jumlah cucian, dan jadwal jemput lewat WhatsApp.'],
  ['Jemput', 'Kurir menimbang, mencatat item, lalu memberi estimasi selesai.'],
  ['Proses', 'Cucian dipisah, dicuci, dikeringkan, disetrika, dan dikemas rapi.'],
  ['Antar', 'Pesanan diantar kembali dengan nota digital dan status pembayaran.'],
]

const prices = [
  {
    name: 'Reguler',
    price: 'Rp8.000/kg',
    time: '2 hari',
    features: ['Cuci kering lipat', 'Setrika rapi', 'Parfum pilihan'],
  },
  {
    name: 'Express',
    price: 'Rp14.000/kg',
    time: '24 jam',
    featured: true,
    features: ['Prioritas proses', 'Packing premium', 'Update status cepat'],
  },
  {
    name: 'Satuan',
    price: 'Mulai Rp15.000',
    time: 'Sesuai item',
    features: ['Pemisahan bahan', 'Spot treatment', 'Inspeksi sebelum kirim'],
  },
]

const guarantees = [
  ['Satu pelanggan satu mesin', 'Cucian tidak dicampur dengan pesanan lain.'],
  ['Kontrol noda awal', 'Tim mengecek area rawan noda sebelum masuk proses.'],
  ['Packing tersegel', 'Pakaian kembali dalam kemasan bersih dan mudah disimpan.'],
]

const branches = [
  { name: 'Matraman', address: 'Jl. Matraman Raya', position: [-6.2048, 106.8622] },
  { name: 'Rawamangun', address: 'Jl. Balai Pustaka', position: [-6.1936, 106.8841] },
  { name: 'Jatinegara', address: 'Jl. Bekasi Barat', position: [-6.2214, 106.8714] },
  { name: 'Duren Sawit', address: 'Jl. Radin Inten II', position: [-6.2367, 106.9147] },
  { name: 'Cakung', address: 'Jl. Raya Penggilingan', position: [-6.1847, 106.9472] },
  { name: 'Cipayung', address: 'Jl. Bambu Apus', position: [-6.3195, 106.9021] },
]

const createBranchIcon = (index) =>
  divIcon({
    className: 'leaflet-branch-icon',
    html: `<span class="map-pin-shape"><span>${index + 1}</span></span>`,
    iconSize: [38, 46],
    iconAnchor: [19, 44],
    popupAnchor: [0, -40],
  })

const testimonials = [
  {
    name: 'Maya A.',
    role: 'Ibu rumah tangga',
    quote:
      'Jemputnya tepat waktu dan baju anak-anak selalu wangi bersih. Sangat membantu saat minggu padat.',
  },
  {
    name: 'Reza P.',
    role: 'Karyawan',
    quote:
      'Pakai express untuk kemeja kerja, hasil setrikanya rapi dan bisa selesai sebelum malam.',
  },
  {
    name: 'Nadia K.',
    role: 'Pemilik kos',
    quote:
      'Respons admin cepat, kurir sopan, dan nota digitalnya jelas. Anak kos jadi gampang pesan.',
  },
]

const faqs = [
  ['Apakah bisa jemput antar?', 'Bisa. Jadwal jemput antar tersedia setiap hari sesuai area layanan.'],
  ['Berapa minimal order?', 'Minimal 3 kg untuk layanan kiloan jemput antar. Di bawah itu tetap bisa diproses dengan biaya minimum.'],
  ['Bagaimana jika ada pakaian khusus?', 'Beritahu admin saat booking. Tim akan memberi rekomendasi proses terbaik sebelum cucian dikerjakan.'],
]

function App() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Rudi Laundry home">
          <span className="brand-mark">
            <WashingMachine size={22} strokeWidth={2.4} />
          </span>
          <span>
            <strong>Rudi Laundry</strong>
            <small>Clean care studio</small>
          </span>
        </a>
        <nav aria-label="Navigasi utama">
          {navItems.map(([label, href]) => (
            <a key={label} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <a className="header-cta" href="https://wa.me/6281234567890" target="_blank" rel="noreferrer">
          <MessageCircle size={18} />
          WhatsApp
        </a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">Laundry kiloan dan satuan dengan jemput antar</p>
            <h1>Cucian bersih, rapi, dan kembali tepat saat dibutuhkan.</h1>
            <p className="hero-copy">
              Rudi Laundry membantu keluarga, pekerja, dan pemilik kos mengurus cucian harian dengan proses higienis,
              admin responsif, dan kurir yang siap datang ke alamatmu.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="https://wa.me/6281234567890" target="_blank" rel="noreferrer">
                <MessageCircle size={20} />
                Pesan jemput
              </a>
              <a className="ghost-button" href="#layanan">
                Lihat layanan
                <ArrowRight size={19} />
              </a>
            </div>
          </div>
          <div className="hero-panel" aria-label="Ringkasan layanan">
            <span>
              <Truck size={18} />
              Jemput antar harian
            </span>
            <span>
              <Clock3 size={18} />
              Express 24 jam
            </span>
            <span>
              <BadgeCheck size={18} />
              Nota digital
            </span>
          </div>
        </section>

        <section className="stats-strip" aria-label="Statistik Rudi Laundry">
          {stats.map(([value, label]) => (
            <div key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </section>

        <section className="section about-section" id="tentang">
          <div className="section-kicker">Tentang kami</div>
          <div className="split-layout">
            <div>
              <h2>Laundry terdekat yang dibuat untuk rutinitas padat.</h2>
              <p>
                Kami menggabungkan standar outlet profesional dengan layanan rumahan yang hangat. Setiap pesanan
                dicatat, dipisah, dan diproses mengikuti instruksi pelanggan supaya pakaian tetap aman sampai kembali
                ke lemari.
              </p>
              <div className="guarantee-list">
                {guarantees.map(([title, text]) => (
                  <article key={title}>
                    <Check size={18} />
                    <div>
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
            <figure className="image-feature">
              <img
                src="https://images.pexels.com/photos/4049148/pexels-photo-4049148.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Tumpukan pakaian bersih yang sudah dilipat"
              />
              <figcaption>
                <Sparkles size={17} />
                Dipilah, dicuci, disetrika, dan dikemas dengan standar rapi.
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="section service-section" id="layanan">
          <div className="section-heading">
            <div>
              <div className="section-kicker">Layanan</div>
              <h2>Pilih perawatan sesuai jenis cucian.</h2>
            </div>
            <p>
              Dari pakaian harian sampai item berukuran besar, semua masuk proses yang disesuaikan dengan bahan dan
              tingkat kotor.
            </p>
          </div>
          <div className="service-grid">
            {services.map(({ icon: Icon, title, text }) => (
              <article className="service-card" key={title}>
                <span className="icon-box">
                  <Icon size={24} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="process-band">
          <div className="section process-heading">
            <div>
              <div className="section-kicker">Alur pesanan</div>
              <h2>Empat langkah sampai cucian kembali.</h2>
            </div>
            <a className="text-link" href="#kontak">
              Atur jadwal
              <ArrowRight size={18} />
            </a>
          </div>
          <div className="process-grid">
            {process.map(([title, text], index) => (
              <article key={title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section pricing-section" id="harga">
          <div className="section-heading">
            <div>
              <div className="section-kicker">Harga</div>
              <h2>Paket jelas untuk kebutuhan harian.</h2>
            </div>
            <p>Harga bisa disesuaikan untuk karpet, gordyn, boneka besar, atau item dengan treatment khusus.</p>
          </div>
          <div className="pricing-grid">
            {prices.map((plan) => (
              <article className={plan.featured ? 'price-card featured' : 'price-card'} key={plan.name}>
                <div className="price-top">
                  <span>{plan.name}</span>
                  <small>{plan.time}</small>
                </div>
                <strong>{plan.price}</strong>
                <ul>
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <Check size={17} />
                      {feature}
                    </li>
                  ))}
                </ul>
                <a href="https://wa.me/6281234567890" target="_blank" rel="noreferrer">
                  Pilih paket
                  <ArrowRight size={18} />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="section area-section" id="area">
          <div>
            <div className="section-kicker">Area layanan</div>
            <h2>Kurir kami menjangkau area timur Jakarta dan sekitarnya.</h2>
            <p>
              Jadwal pickup bisa diatur pagi, siang, atau sore. Untuk order kantor, kos, dan apartemen, admin dapat
              menyiapkan jadwal rutin mingguan.
            </p>
            <div className="area-tags">
              {branches.map((branch) => (
                <span key={branch.name}>
                  <MapPin size={16} />
                  {branch.name}
                </span>
              ))}
            </div>
          </div>
          <div className="branch-map" aria-label="Peta enam cabang Rudi Laundry di Jakarta Timur">
            <div className="map-topbar">
              <span>Jakarta Timur</span>
              <strong>6 Cabang</strong>
            </div>
            <div className="map-canvas">
              <MapContainer
                center={[-6.242, 106.902]}
                zoom={11}
                scrollWheelZoom={false}
                zoomControl={false}
                className="leaflet-map"
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <ZoomControl position="bottomright" />
                {branches.map((branch, index) => (
                  <Marker key={branch.name} position={branch.position} icon={createBranchIcon(index)}>
                    <Popup>
                      <strong>{branch.name}</strong>
                      <br />
                      {branch.address}
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>
            <div className="branch-list">
              {branches.map((branch, index) => (
                <article key={branch.name}>
                  <span>{index + 1}</span>
                  <div>
                    <strong>{branch.name}</strong>
                    <p>{branch.address}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section testimonials-section">
          <div className="section-heading">
            <div>
              <div className="section-kicker">Testimonial</div>
              <h2>Dipercaya pelanggan yang butuh hasil konsisten.</h2>
            </div>
            <div className="rating-pill">
              <Star size={18} fill="currentColor" />
              4.9 dari 5
            </div>
          </div>
          <div className="testimonial-grid">
            {testimonials.map((item) => (
              <article key={item.name}>
                <div className="stars" aria-label="5 bintang">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} size={16} fill="currentColor" />
                  ))}
                </div>
                <p>{item.quote}</p>
                <strong>{item.name}</strong>
                <span>{item.role}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="section faq-section">
          <div>
            <div className="section-kicker">FAQ</div>
            <h2>Pertanyaan yang sering masuk.</h2>
          </div>
          <div className="faq-list">
            {faqs.map(([question, answer]) => (
              <details key={question}>
                <summary>
                  {question}
                  <ChevronDown size={19} />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="contact-section" id="kontak">
          <div>
            <div className="section-kicker">Kontak</div>
            <h2>Siap kosongkan keranjang cucian hari ini?</h2>
            <p>
              Kirim pesan sekarang untuk cek jadwal jemput terdekat. Admin akan membalas dengan estimasi, area, dan
              pilihan paket yang paling pas.
            </p>
          </div>
          <div className="contact-actions">
            <a className="primary-button" href="https://wa.me/6281234567890" target="_blank" rel="noreferrer">
              <MessageCircle size={20} />
              Chat WhatsApp
            </a>
            <a className="ghost-button dark" href="tel:+6281234567890">
              <Phone size={19} />
              Telepon outlet
            </a>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-brand">
          <span className="brand-mark">
            <Building2 size={21} />
          </span>
          <div>
            <strong>Rudi Laundry</strong>
            <p>Jl. Alternatif Cibubur, Bekasi, Indonesia</p>
          </div>
        </div>
        <p>© 2026 Rudi Laundry. Fresh clothes, calm days.</p>
      </footer>
    </div>
  )
}

export default App
