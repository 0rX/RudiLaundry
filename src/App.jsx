import {
  Armchair,
  ArrowRight,
  BadgeCheck,
  BedDouble,
  BrushCleaning,
  Building2,
  CarFront,
  Check,
  ChevronDown,
  Clock3,
  House,
  MapPin,
  MessageCircle,
  Phone,
  Sofa,
  Sparkles,
  SprayCan,
  Star,
  Truck,
} from 'lucide-react'
import { divIcon } from 'leaflet'
import { MapContainer, Marker, Popup, TileLayer, ZoomControl } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import serviceHome from './assets/service-cartoon-home.jpg'
import serviceJokMobil from './assets/service-cartoon-jok-mobil.jpg'
import serviceKarpet from './assets/service-cartoon-karpet.jpg'
import serviceKasur from './assets/service-cartoon-kasur.jpg'
import serviceKursi from './assets/service-cartoon-kursi.jpg'
import serviceSofa from './assets/service-cartoon-sofa.jpg'
import './App.css'

const businessName = 'Rudi CleanCare'

const navItems = [
  ['Tentang', '#tentang'],
  ['Layanan', '#layanan'],
  ['Harga', '#harga'],
  ['Area', '#area'],
  ['Kontak', '#kontak'],
]

const stats = [
  ['6+', 'tim lapangan'],
  ['Same day', 'jadwal tersedia'],
  ['4.9/5', 'rating pelanggan'],
  ['6 area', 'Jakarta Timur'],
]

const services = [
  {
    icon: BedDouble,
    title: 'Cuci Kasur',
    image: serviceKasur,
    price: 'Mulai Rp150.000',
    badges: ['Anti tungau', 'Deep extraction', 'Deodorizing'],
    text: 'Deep vacuum, shampoo extraction, dan drying untuk mengangkat debu, tungau, noda, dan bau lembap.',
    detailTitle: 'Kasur bersih itu bukan cuma soal noda hilang, tapi tidur yang terasa lebih lega.',
    detailText:
      'Kasur menyimpan debu halus, keringat, tungau, dan bau yang sering tidak terlihat. Tim kami membersihkan permukaan dan lapisan atas kasur dengan vacuum tungau, shampoo lembut, extraction, lalu deodorizer agar kasur kembali nyaman dipakai.',
    points: ['Cocok untuk spring bed, topper, dan kasur anak', 'Membantu mengurangi bau lembap dan debu halus', 'Dikerjakan di rumah tanpa perlu angkut kasur'],
  },
  {
    icon: Sofa,
    title: 'Cuci Sofa',
    image: serviceSofa,
    price: 'Mulai Rp120.000',
    badges: ['Bebas bau apek', 'Spot cleaning', 'Aman untuk kain'],
    text: 'Perawatan sofa kain, suede, dan kulit sintetis dengan treatment sesuai bahan dan tingkat noda.',
    detailTitle: 'Sofa sering jadi pusat rumah, jadi wajar kalau paling cepat kusam.',
    detailText:
      'Kami membersihkan sofa berdasarkan jenis bahan dan kondisi noda. Area dudukan, sandaran, sela lipatan, dan bagian yang sering tersentuh diproses lebih detail supaya sofa terlihat lebih cerah dan terasa lebih segar.',
    points: ['Treatment untuk sofa kain dan kulit sintetis', 'Spot cleaning untuk noda harian', 'Aman untuk ruang keluarga, kantor, dan ruang tunggu'],
  },
  {
    icon: CarFront,
    title: 'Cuci Jok Mobil',
    image: serviceJokMobil,
    price: 'Mulai Rp250.000',
    badges: ['Interior segar', 'Karpet dasar', 'Bebas lembap'],
    text: 'Pembersihan jok, karpet dasar, plafon, dan interior mobil agar kabin kembali segar.',
    detailTitle: 'Kalau kabin mulai apek, perjalanan pendek pun terasa kurang enak.',
    detailText:
      'Layanan interior mobil fokus pada jok, karpet dasar, sela kursi, dan area yang sering menyimpan bau. Tim membawa alat portable sehingga pengerjaan bisa dilakukan di rumah atau kantor selama tersedia area parkir.',
    points: ['Untuk jok fabric, semi kulit, dan karpet dasar', 'Membantu mengangkat bau makanan dan lembap', 'Cocok sebelum jual mobil atau perjalanan jauh'],
  },
  {
    icon: Armchair,
    title: 'Cuci Kursi',
    image: serviceKursi,
    price: 'Mulai Rp25.000/kursi',
    badges: ['Kursi kantor', 'Kursi makan', 'Order banyak'],
    text: 'Cocok untuk kursi kantor, kursi makan, kursi tunggu, dan furniture berlapis kain.',
    detailTitle: 'Kursi yang terlihat biasa saja sering menyimpan debu di bagian yang paling sering dipakai.',
    detailText:
      'Kami membersihkan kursi satuan maupun jumlah banyak untuk rumah, kantor, cafe, atau ruang tunggu. Prosesnya dibuat efisien agar banyak kursi bisa selesai tanpa mengganggu operasional terlalu lama.',
    points: ['Bisa untuk order rumah atau kantor', 'Pengerjaan rapi untuk kursi berlapis kain', 'Tersedia estimasi khusus untuk jumlah banyak'],
  },
  {
    icon: House,
    title: 'Home Deep Cleaning',
    image: serviceHome,
    price: 'Mulai Rp350.000',
    badges: ['Rumah & apartemen', 'Pasca renovasi', 'Tim lengkap'],
    text: 'Bersih menyeluruh untuk kamar, ruang keluarga, dapur, kamar mandi, dan area padat aktivitas.',
    detailTitle: 'Untuk rumah yang sudah lama ingin dibereskan, tapi selalu kalah oleh jadwal.',
    detailText:
      'Home deep cleaning membantu membersihkan area yang sering tertunda: sudut ruangan, permukaan berdebu, kamar mandi, dapur, dan area keluarga. Tim datang dengan pembagian kerja agar proses lebih cepat dan hasilnya terasa menyeluruh.',
    points: ['Cocok setelah renovasi ringan, pindahan, atau acara keluarga', 'Area kerja disepakati sebelum mulai', 'Bisa digabung dengan cuci sofa atau kasur'],
  },
  {
    icon: BrushCleaning,
    title: 'Cuci Karpet',
    image: serviceKarpet,
    price: 'Mulai Rp15.000/m2',
    badges: ['Rumah & kantor', 'Karpet masjid', 'Extraction'],
    text: 'Pembersihan karpet rumah, kantor, dan musholla dengan proses sikat, ekstraksi, dan deodorizing.',
    detailTitle: 'Karpet bersih membuat ruangan langsung terasa lebih ringan.',
    detailText:
      'Karpet yang sering diinjak cepat menyimpan debu, rambut, dan bau. Kami menyesuaikan proses dengan ukuran dan bahan karpet, lalu memakai extraction untuk membantu mengangkat sisa air dan kotoran.',
    points: ['Untuk karpet rumah, kantor, musholla, dan ruang anak', 'Brushing dan extraction sesuai bahan', 'Estimasi harga berdasarkan ukuran dan kondisi'],
  },
]

const process = [
  ['Booking', 'Kirim foto item, alamat, dan jadwal kunjungan lewat WhatsApp.'],
  ['Survey cepat', 'Admin memberi estimasi harga, durasi kerja, dan kebutuhan teknisi.'],
  ['Eksekusi', 'Tim datang membawa mesin, chemical aman, dan pelindung area kerja.'],
  ['Finishing', 'Item dicek ulang, diberi deodorizer, lalu area kerja dirapikan kembali.'],
]

const prices = [
  {
    name: 'Kasur & Sofa',
    price: 'Mulai Rp150.000',
    time: '60-120 menit',
    features: ['Vacuum tungau', 'Shampoo extraction', 'Deodorizer ringan'],
  },
  {
    name: 'Home Visit',
    price: 'Mulai Rp350.000',
    time: '2-4 jam',
    featured: true,
    features: ['Tim datang ke lokasi', 'Peralatan lengkap', 'Prioritas jadwal harian'],
  },
  {
    name: 'Interior Mobil',
    price: 'Mulai Rp250.000',
    time: '90-180 menit',
    features: ['Jok dan karpet dasar', 'Spot stain treatment', 'Kabin lebih segar'],
  },
]

const guarantees = [
  ['Chemical aman keluarga', 'Produk pembersih dipilih agar nyaman untuk rumah dengan anak dan hewan peliharaan.'],
  ['Mesin ekstraksi profesional', 'Kotoran, sisa shampoo, dan cairan diangkat dengan mesin wet and dry extraction.'],
  ['Teknisi datang rapi', 'Tim membawa perlengkapan, menjaga area kerja, dan membersihkan sisa proses sebelum pulang.'],
]

const branches = [
  { name: 'Matraman', address: 'Base teknisi Matraman', position: [-6.2048, 106.8622] },
  { name: 'Rawamangun', address: 'Base teknisi Rawamangun', position: [-6.1936, 106.8841] },
  { name: 'Jatinegara', address: 'Base teknisi Jatinegara', position: [-6.2214, 106.8714] },
  { name: 'Duren Sawit', address: 'Base teknisi Duren Sawit', position: [-6.2367, 106.9147] },
  { name: 'Cakung', address: 'Base teknisi Cakung', position: [-6.1847, 106.9472] },
  { name: 'Cipayung', address: 'Base teknisi Cipayung', position: [-6.3195, 106.9021] },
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
    role: 'Pelanggan rumah tangga',
    quote:
      'Kasur anak dibersihkan di rumah, hasilnya wangi dan tidak lembap. Timnya rapi, datang sesuai jadwal.',
  },
  {
    name: 'Reza P.',
    role: 'Pemilik mobil harian',
    quote:
      'Jok mobil yang bau apek jadi segar lagi. Prosesnya jelas dari awal, harga sesuai estimasi.',
  },
  {
    name: 'Nadia K.',
    role: 'Pengelola kantor',
    quote:
      'Sofa ruang tunggu kantor terlihat jauh lebih bersih. Admin cepat balas dan teknisi bawa alat lengkap.',
  },
]

const faqs = [
  ['Apakah teknisi datang ke rumah?', 'Ya. Layanan ini berbasis panggilan, jadi tim datang ke rumah, kantor, apartemen, atau lokasi mobil Anda.'],
  ['Apakah kasur atau sofa langsung kering?', 'Tingkat kering tergantung bahan dan sirkulasi udara. Umumnya item terasa lembap ringan dan perlu dianginkan beberapa jam.'],
  ['Apakah harga bisa berubah?', 'Bisa jika ukuran, bahan, atau kondisi noda berbeda dari foto awal. Admin akan konfirmasi sebelum pekerjaan dimulai.'],
]

function App() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#home" aria-label={`${businessName} home`}>
          <span className="brand-mark">
            <SprayCan size={22} strokeWidth={2.4} />
          </span>
          <span>
            <strong>{businessName}</strong>
            <small>On-call cleaning service</small>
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
            <p className="eyebrow">Cleaning service panggilan untuk rumah, kantor, dan mobil</p>
            <h1>Kasur, sofa, jok mobil, dan karpet kembali bersih tanpa repot.</h1>
            <p className="hero-copy">
              {businessName} mengirim teknisi berpengalaman langsung ke lokasi Anda dengan mesin ekstraksi, vacuum
              tungau, dan treatment noda untuk furniture serta interior yang lebih segar.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="https://wa.me/6281234567890" target="_blank" rel="noreferrer">
                <MessageCircle size={20} />
                Booking teknisi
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
              Datang ke lokasi
            </span>
            <span>
              <Clock3 size={18} />
              Jadwal same day
            </span>
            <span>
              <BadgeCheck size={18} />
              Teknisi terlatih
            </span>
          </div>
        </section>

        <section className="stats-strip" aria-label={`Statistik ${businessName}`}>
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
              <h2>Tim cleaning panggilan untuk item besar yang sulit dibersihkan sendiri.</h2>
              <p>
                Kami fokus pada pembersihan kasur, sofa, karpet, kursi, dan interior mobil di lokasi pelanggan. Setiap
                pekerjaan diawali pengecekan bahan, kondisi noda, dan area kerja agar proses aman, efektif, dan tidak
                mengganggu aktivitas rumah.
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
                src="https://images.pexels.com/photos/4107284/pexels-photo-4107284.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Teknisi membersihkan sofa dengan alat vacuum"
              />
              <figcaption>
                <Sparkles size={17} />
                Deep cleaning on-site untuk furniture, karpet, dan interior.
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="section service-section" id="layanan">
          <div className="section-heading service-heading">
            <div>
              <div className="section-kicker">Layanan</div>
              <h2>Layanan unggulan untuk furniture, rumah, dan interior mobil.</h2>
            </div>
            <p>
              Seperti penyedia cleaning panggilan profesional lainnya, setiap layanan dibuat mudah dibaca: jenis item,
              estimasi harga awal, manfaat utama, dan tombol booking langsung.
            </p>
          </div>

          <div className="service-card-grid">
            {services.map((service) => {
              const Icon = service.icon

              return (
                <article className="featured-service-card" key={service.title}>
                  <figure>
                    <img src={service.image} alt={`Ilustrasi ${service.title}`} />
                    <span className="service-price-pill">{service.price}</span>
                  </figure>
                  <div className="featured-service-body">
                    <span className="icon-box compact">
                      <Icon size={20} />
                    </span>
                    <h3>{service.title}</h3>
                    <p>{service.text}</p>
                    <div className="service-benefit-tags" aria-label={`Keunggulan ${service.title}`}>
                      {service.badges.map((badge) => (
                        <span key={badge}>{badge}</span>
                      ))}
                    </div>
                    <a className="service-book-link" href="https://wa.me/6281234567890" target="_blank" rel="noreferrer">
                      Booking layanan
                      <ArrowRight size={17} />
                    </a>
                  </div>
                </article>
              )
            })}
          </div>
          <p className="service-price-note">*Harga tergantung ukuran, bahan, kondisi noda, dan jarak lokasi.</p>
        </section>

        <section className="process-band">
          <div className="section process-heading">
            <div>
              <div className="section-kicker">Alur booking</div>
              <h2>Dari foto item sampai teknisi selesai bekerja.</h2>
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
              <h2>Paket awal untuk kebutuhan paling sering.</h2>
            </div>
            <p>
              Harga final mengikuti ukuran, bahan, tingkat noda, jumlah item, dan jarak lokasi. Kirim foto untuk
              estimasi cepat.
            </p>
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
                  Cek estimasi
                  <ArrowRight size={18} />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="section area-section" id="area">
          <div>
            <div className="section-kicker">Area layanan</div>
            <h2>Teknisi kami siaga di beberapa titik Jakarta Timur.</h2>
            <p>
              Cabang lapangan tersebar agar tim lebih cepat menjangkau rumah, apartemen, kantor, dan lokasi mobil Anda.
              Jadwal dapat dipilih pagi, siang, atau sore.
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
          <div className="branch-map" aria-label={`Peta enam base teknisi ${businessName} di Jakarta Timur`}>
            <div className="map-topbar">
              <span>Jakarta Timur</span>
              <strong>6 Base</strong>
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
              <h2>Dipercaya pelanggan yang butuh rumah lebih segar.</h2>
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
            <h2>Siap jadwalkan cleaning panggilan hari ini?</h2>
            <p>
              Kirim foto kasur, sofa, jok mobil, karpet, atau area yang ingin dibersihkan. Admin akan memberi estimasi
              dan slot teknisi terdekat.
            </p>
          </div>
          <div className="contact-actions">
            <a className="primary-button" href="https://wa.me/6281234567890" target="_blank" rel="noreferrer">
              <MessageCircle size={20} />
              Chat WhatsApp
            </a>
            <a className="ghost-button dark" href="tel:+6281234567890">
              <Phone size={19} />
              Telepon admin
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
            <strong>{businessName}</strong>
            <p>Cleaning service panggilan area Jakarta Timur</p>
          </div>
        </div>
        <p>(c) 2026 {businessName}. Clean surfaces, calmer spaces.</p>
      </footer>
    </div>
  )
}

export default App
