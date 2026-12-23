import { useEffect, useRef, useState } from 'react'
import SplitText from './component/SplitText'
import profile from './assets/vito.jpeg'
import logo from './assets/vicoust.png'
import './App.css'

const LOGO = logo

/* =====================================================
   DATA YANG BISA KAMU EDIT
===================================================== */
const NAV = [
  ['home', 'Home'],
  ['about', 'About'],
  ['skill', 'Skill'],
  ['portofolio', 'Portofolio'],
  ['contact', 'Contact'],
]

const ROLES = ['Web Developer', 'Mahasiswa Informatika', 'Fast Learner']

const FACTS = [
  ['Nama', 'Gustavito Dany Anggoro'],
  ['Kampus', 'UKWMS'],
  ['Prodi', 'Teknik Informatika'],
  ['Domisili', 'Surabaya'],
]

const SKILL_GROUPS = [
  {
    icon: '🎨',
    title: 'Frontend',
    desc: 'Membuat tampilan website yang rapi dan nyaman di semua layar.',
    tags: ['HTML', 'CSS', 'Bootstrap', 'JavaScript', 'React'],
  },
  {
    icon: '⚙️',
    title: 'Logika & Backend',
    desc: 'Belajar menyusun logika program dan mengolah data.',
    tags: ['Python', 'JavaScript'],
  },
  {
    icon: '🧰',
    title: 'Tools',
    desc: 'Alat yang dipakai sehari-hari saat mengerjakan proyek.',
    tags: ['VS Code', 'Vite', 'Git'],
  },
]

/*
  PROYEK: untuk memasang gambar
  1) Taruh gambar di src/assets, contoh proyek1.jpg
  2) Tambahkan di atas:  import proyek1 from './assets/proyek1.jpg'
  3) Isi  image: proyek1  (kalau masih null, tampil kotak kosong)
*/
const PROJECTS = [
  {
    image: null,
    tag: 'JavaScript',
    title: 'Katalog Produk',
    desc: 'Halaman katalog yang menampilkan produk memakai loop dan manipulasi DOM.',
  },
  {
    image: null,
    tag: 'JavaScript',
    title: 'Keranjang Belanja',
    desc: 'Tambah, hapus, dan hitung total belanja secara langsung di browser.',
  },
  {
    image: null,
    tag: 'React',
    title: 'Website Portofolio',
    desc: 'Website personal dengan React, penuh animasi dan responsif.',
  },
]

const EMAIL = 'emailkamu@example.com' // ganti dengan emailmu
const SOCIALS = [
  ['Instagram', 'https://instagram.com/'],
  ['GitHub', 'https://github.com/'],
  ['LinkedIn', 'https://linkedin.com/'],
]

/* =====================================================
   HOOKS & KOMPONEN KECIL
===================================================== */
function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('show')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.15 }
    )
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [ids])
  return active
}

function ScrollBar() {
  const [w, setW] = useState(0)
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement
      setW((h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return <div className="scrollbar" style={{ width: `${w}%` }} />
}

function Typewriter({ words }) {
  const [i, setI] = useState(0)
  const [n, setN] = useState(0)
  const [del, setDel] = useState(false)

  useEffect(() => {
    const w = words[i]
    const full = !del && n === w.length
    const t = setTimeout(
      () => {
        if (!del && n < w.length) setN(n + 1)
        else if (!del) setDel(true)
        else if (n > 0) setN(n - 1)
        else {
          setDel(false)
          setI((i + 1) % words.length)
        }
      },
      full ? 1400 : del ? 40 : 90
    )
    return () => clearTimeout(t)
  }, [n, del, i, words])

  return (
    <span className="typed">
      {words[i].slice(0, n)}
      <i className="caret" />
    </span>
  )
}

function Tilt({ children, className }) {
  const ref = useRef(null)
  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    ref.current.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-6px)`
  }
  const leave = () => (ref.current.style.transform = '')
  return (
    <div ref={ref} className={className} onMouseMove={move} onMouseLeave={leave}>
      {children}
    </div>
  )
}

function SectionHead({ title, text }) {
  return (
    <div className="section-head reveal">
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}

/* =====================================================
   APP
===================================================== */
function App() {
  const [menu, setMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [form, setForm] = useState({ nama: '', pesan: '' })
  const ids = NAV.map(([id]) => id)
  const active = useActiveSection(ids)

  useReveal()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const sendMail = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Pesan dari ${form.nama}`)
    const body = encodeURIComponent(form.pesan)
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`
  }

  const marquee = [...new Set(SKILL_GROUPS.flatMap((g) => g.tags))]

  return (
    <main>
      <ScrollBar />

      {/* NAVBAR */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <a href="#home" className="brand">
          {LOGO ? (
            <img src={LOGO} alt="Logo" className="brand-logo" />
          ) : (
            <span className="brand-slot">Logo</span>
          )}
          <span className="brand-name">Vicoust</span>
        </a>

        <button
          className={`burger ${menu ? 'open' : ''}`}
          onClick={() => setMenu(!menu)}
          aria-label="Buka menu"
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`nav-links ${menu ? 'open' : ''}`}>
          {NAV.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className={active === id ? 'active' : ''}
              onClick={() => setMenu(false)}
            >
              {label}
            </a>
          ))}
        </div>
      </nav>

      {/* HOME */}
      <section className="hero" id="home">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="grid-bg" />

        <div className="hero-content">
          <p className="hero-hello">Selamat datang di website saya</p>

          <SplitText
            text="Halo, Saya Gustavito."
            className="hero-title"
            delay={80}
            duration={0.7}
            splitType="chars"
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
          />

          <h2 className="hero-role">
            Saya seorang <Typewriter words={ROLES} />
          </h2>

          <p className="hero-text">
            Saya tertarik dengan dunia teknologi, pemrograman, dan
            pengembangan website. Saat ini saya terus belajar membuat
            tampilan yang menarik dan berguna.
          </p>

          <div className="hero-buttons">
            <a href="#portofolio" className="btn btn-primary">
              Lihat Karya
            </a>
            <a href="#contact" className="btn btn-outline">
              Hubungi Saya
            </a>
          </div>
        </div>

        {/* Nanti bagian ini bisa diganti komponen Lanyard */}
        <div className="hero-visual">
          <div className="ring ring-1" />
          <div className="ring ring-2" />
          <div className="photo">
            <img src={profile} alt="Foto Vito" />
          </div>
          <span className="chip chip-1">React</span>
          <span className="chip chip-2">JavaScript</span>
          <span className="chip chip-3">CSS</span>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section" id="about">
        <SectionHead
          title="Tentang Saya"
          text="Sedikit cerita tentang siapa saya dan apa yang sedang saya pelajari."
        />

        <div className="about-grid">
          <div className="about-text reveal">
            <h3>Belajar, berkembang, dan berkarya.</h3>
            <p>
              Halo! Saya Gustavito Dany Anggoro, mahasiswa Teknik Informatika
              yang tertarik pada teknologi dan dunia digital.
            </p>
            <p>
              Saya senang mempelajari hal baru, terutama pemrograman dan
              pembuatan website. Setiap proyek adalah kesempatan untuk
              belajar lebih banyak.
            </p>
          </div>

          <div className="facts reveal">
            {FACTS.map(([k, v]) => (
              <div className="fact" key={k}>
                <span>{k}</span>
                <strong>{v}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILL */}
      <section className="section alt" id="skill">
        <SectionHead
          title="Skill"
          text="Teknologi yang saya pelajari dan gunakan untuk membuat proyek."
        />

        <div className="skill-grid">
          {SKILL_GROUPS.map((g, i) => (
            <div
              className="skill-card reveal"
              key={g.title}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <div className="skill-icon">{g.icon}</div>
              <h3>{g.title}</h3>
              <p>{g.desc}</p>
              <div className="tags">
                {g.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[...marquee, ...marquee, ...marquee, ...marquee].map((t, i) => (
              <span key={i}>{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* PORTOFOLIO */}
      <section className="section" id="portofolio">
        <SectionHead
          title="Portofolio"
          text="Beberapa proyek yang pernah saya kerjakan."
        />

        <div className="project-grid">
          {PROJECTS.map((p, i) => (
            <div
              className="reveal"
              key={p.title}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <Tilt className="project-card">
                <div className="project-img">
                  {p.image ? (
                    <img src={p.image} alt={p.title} />
                  ) : (
                    <div className="img-empty">
                      <span>🖼️</span>
                      Tempat gambar
                    </div>
                  )}
                  <em className="project-tag">{p.tag}</em>
                </div>
                <div className="project-body">
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                </div>
              </Tilt>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="section contact" id="contact">
        <SectionHead
          title="Mari terhubung"
          text="Punya pertanyaan atau ingin berkolaborasi? Kirim pesan di sini."
        />

        <div className="contact-box reveal">
          <form onSubmit={sendMail} className="contact-form">
            <label>
              Nama
              <input
                required
                value={form.nama}
                onChange={(e) => setForm({ ...form, nama: e.target.value })}
                placeholder="Nama kamu"
              />
            </label>
            <label>
              Pesan
              <textarea
                required
                rows="4"
                value={form.pesan}
                onChange={(e) => setForm({ ...form, pesan: e.target.value })}
                placeholder="Tulis pesanmu"
              />
            </label>
            <button className="btn btn-primary" type="submit">
              Kirim Pesan
            </button>
          </form>

          <div className="socials">
            {SOCIALS.map(([name, url]) => (
              <a key={name} href={url} target="_blank" rel="noreferrer">
                {name}
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer>
        <p>© 2026 Gustavito Dany Anggoro. All Rights Reserved.</p>
        <a href="#home">Kembali ke atas ↑</a>
      </footer>
    </main>
  )
}

export default App