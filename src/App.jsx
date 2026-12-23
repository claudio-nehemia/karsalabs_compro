import React, { useState } from 'react';
import {
  ArrowUpRight,
  ArrowRight,
  Check,
  ChevronDown,
  Mail,
  MessageCircle,
  Menu,
  X,
  ShieldCheck,
  Clock,
  Sparkles,
} from 'lucide-react';
import {
  CONTACT,
  CATEGORIES,
  PROJECTS,
  SERVICES,
  PRICING_TIERS,
  PAIN_POINTS,
  STEPS,
  FAQS,
  getWhatsAppLink,
} from './data/projects';
import ProjectVisual from './components/ProjectVisual';
import ProjectModal from './components/ProjectModal';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Quick WhatsApp Brief Form state
  const [briefService, setBriefService] = useState('Website Bisnis');
  const [briefBusiness, setBriefBusiness] = useState('');
  const [briefBudget, setBriefBudget] = useState('Belum tau, mau tanya dulu');

  const filteredProjects =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const waMainLink = getWhatsAppLink();

  const handleSendBrief = (e) => {
    e.preventDefault();
    const usaha = briefBusiness.trim() || '(belum diisi)';
    const msg = `Halo Karsa Labs! Saya mau konsultasi gratis:\n• Kebutuhan: ${briefService}\n• Jenis Usaha: ${usaha}\n• Kisaran Budget: ${briefBudget}\n\nBoleh diskusi estimasi & alurnya?`;
    window.open(getWhatsAppLink(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#F5F4EF] text-[#141413]">
      {/* ============================================================
          NAVBAR
      ============================================================ */}
      <header className="sticky top-0 z-40 border-b border-[#E2E0D8] bg-[#F5F4EF]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
          <a href="#" className="flex items-center gap-2.5">
            <img
              src="/brand/logo-mark-dark.svg"
              alt="Karsa Labs Logo"
              className="h-8 w-8 rounded-full"
            />
            <span className="font-display text-lg font-extrabold tracking-tight text-[#141413]">
              karsa labs<span className="text-[#1F4E3D]">.</span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-[#61605A] md:flex">
            <a href="#karya" className="transition hover:text-[#141413]">
              Karya
            </a>
            <a href="#paket" className="transition hover:text-[#141413]">
              Paket & Harga
            </a>
            <a href="#cara-kerja" className="transition hover:text-[#141413]">
              Cara Kerja
            </a>
            <a href="#faq" className="transition hover:text-[#141413]">
              FAQ
            </a>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href={waMainLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#141413] px-4 py-2 text-xs font-semibold text-[#F5F4EF] transition hover:bg-[#1F4E3D]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Chat WA Sekarang
            </a>
          </div>

          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="rounded-lg border border-[#E2E0D8] bg-white p-2 text-[#141413] md:hidden"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="border-t border-[#E2E0D8] bg-[#F5F4EF] px-5 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm font-medium text-[#141413]">
              <a href="#karya" onClick={() => setMobileMenuOpen(false)}>
                Karya
              </a>
              <a href="#paket" onClick={() => setMobileMenuOpen(false)}>
                Paket & Harga
              </a>
              <a href="#cara-kerja" onClick={() => setMobileMenuOpen(false)}>
                Cara Kerja
              </a>
              <a href="#faq" onClick={() => setMobileMenuOpen(false)}>
                FAQ
              </a>
              <a
                href={waMainLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#1F4E3D] px-4 py-2.5 text-sm font-semibold text-white"
              >
                Chat WA Sekarang
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* ============================================================
            HERO SECTION (2-Column High-Conversion Editorial)
        ============================================================ */}
        <section className="mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-8 sm:pb-16 sm:pt-16 md:pb-24 md:pt-20">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* Left: Value Prop & CTA */}
            <div className="min-w-0 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#DFDDD4] bg-[#ECEAE2] px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-[#141413] sm:px-3.5 sm:py-1.5 sm:text-[11px]">
                <span className="h-2 w-2 rounded-full bg-[#1F4E3D]" />
                Web, Mobile App & Software Studio
              </div>

              <h1 className="mt-4 font-display text-[28px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#141413] sm:mt-5 sm:text-4xl lg:text-5xl lg:leading-[1.07]">
                Bikin website & aplikasi yang bikin usahamu lebih rapi dan gampang dapat pelanggan.
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#585751] sm:mt-5 sm:text-base lg:text-[17px]">
                Capek balas chat WA yang sama terus atau pencatatan masih berantakan? Di{' '}
                <strong className="font-semibold text-[#141413]">Karsa Labs</strong>, kamu
                langsung ngobrol sama yang ngerjain—tanpa istilah IT ribet dan harga jelas di
                depan.
              </p>

              {/* Trust Bullets */}
              <div className="mt-5 flex flex-col gap-2 text-xs font-medium text-[#3D3C38] sm:mt-6 sm:flex-row sm:flex-wrap sm:gap-x-5 sm:gap-y-2 sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 shrink-0 text-[#1F4E3D]" />
                  Gratis konsultasi & estimasi
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 shrink-0 text-[#1F4E3D]" />
                  Harga fix sebelum mulai
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 shrink-0 text-[#1F4E3D]" />
                  Garansi & diajarin pakainya
                </span>
              </div>

              {/* Primary & Secondary CTA */}
              <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                <a
                  href={waMainLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1F4E3D] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#173C2F] sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" />
                  Konsultasi Gratis via WA
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="#paket"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#D4D2C8] bg-white px-5 py-3.5 text-sm font-semibold text-[#141413] transition hover:border-[#141413] sm:w-auto"
                >
                  Cek Kisaran Harga
                </a>
              </div>
            </div>

            {/* Right: Conversion Quick-Consult Card */}
            <div className="min-w-0 lg:col-span-5">
              <div className="rounded-2xl border border-[#DCDAD1] bg-white p-4 shadow-[0_14px_40px_rgba(20,20,19,0.06)] sm:p-6">
                <div className="flex items-center justify-between gap-2 border-b border-[#ECEAE2] pb-3.5 sm:pb-4">
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-medium uppercase tracking-wider text-[#1F4E3D] sm:text-[10.5px]">
                      Cek Estimasi Cepat
                    </p>
                    <h2 className="mt-0.5 font-display text-base font-bold text-[#141413] sm:text-lg">
                      Lagi butuh dibikinin apa?
                    </h2>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#E5EFEA] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#1F4E3D]">
                    Respon Cepat
                  </span>
                </div>

                <form onSubmit={handleSendBrief} className="mt-4 space-y-4">
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-[#61605A] sm:text-[10.5px]">
                      1. Pilih Kebutuhan
                    </label>
                    <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                      {['Website Bisnis', 'Aplikasi HP', 'Software Custom'].map((opt) => (
                        <button
                          type="button"
                          key={opt}
                          onClick={() => setBriefService(opt)}
                          className={`rounded-lg border px-2.5 py-2.5 text-center text-xs font-semibold leading-tight transition sm:py-2 ${
                            briefService === opt
                              ? 'border-[#141413] bg-[#141413] text-[#F5F4EF]'
                              : 'border-[#E2E0D8] bg-[#F8F7F4] text-[#52514C] hover:border-[#141413]'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="hero-usaha"
                      className="block font-mono text-[10px] uppercase tracking-wider text-[#61605A] sm:text-[10.5px]"
                    >
                      2. Jenis Usahamu (Singkat Aja)
                    </label>
                    <input
                      id="hero-usaha"
                      type="text"
                      value={briefBusiness}
                      onChange={(e) => setBriefBusiness(e.target.value)}
                      placeholder="Contoh: Kafe, Barbershop, Rental, Kontraktor..."
                      className="mt-1.5 w-full rounded-lg border border-[#DCDAD1] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#9A9991] focus:border-[#1F4E3D] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-[#61605A] sm:text-[10.5px]">
                      3. Kisaran Budget
                    </label>
                    <div className="mt-1.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {[
                        'Mulai 1,5 – 3 jt',
                        '3 – 7 jt',
                        'Di atas 7 jt',
                        'Belum tau, mau tanya dulu',
                      ].map((b) => (
                        <button
                          type="button"
                          key={b}
                          onClick={() => setBriefBudget(b)}
                          className={`rounded-lg border px-3 py-2 text-left text-xs font-medium transition sm:px-2.5 sm:text-[11.5px] ${
                            briefBudget === b
                              ? 'border-[#1F4E3D] bg-[#E5EFEA] font-semibold text-[#1F4E3D]'
                              : 'border-[#E2E0D8] bg-[#F8F7F4] text-[#52514C] hover:border-[#141413]'
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#141413] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#1F4E3D]"
                  >
                    Kirim & Tanya Estimasi di WA
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <p className="text-center text-[11px] text-[#75746E]">
                    Nggak harus langsung deal. Tanya-tanya dulu santai aja.
                  </p>
                </form>
              </div>
            </div>
          </div>

          {/* Factual Proof Strip */}
          <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[#E2E0D8] pt-6 sm:mt-14 sm:grid-cols-4 sm:gap-6 sm:pt-8">
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-wider text-[#61605A] sm:text-xs">
                Rekam Jejak
              </p>
              <p className="mt-1 font-display text-lg font-bold text-[#141413] sm:text-xl">
                10+ Sistem Nyata
              </p>
            </div>
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-wider text-[#61605A] sm:text-xs">
                Mobile App
              </p>
              <p className="mt-1 font-display text-lg font-bold text-[#141413] sm:text-xl">
                Android & iOS
              </p>
            </div>
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-wider text-[#61605A] sm:text-xs">
                Mulai Dari
              </p>
              <p className="mt-1 font-display text-lg font-bold text-[#1F4E3D] sm:text-xl">
                Rp 1,5 Juta
              </p>
            </div>
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-wider text-[#61605A] sm:text-xs">
                Komunikasi
              </p>
              <p className="mt-1 font-display text-lg font-bold text-[#141413] sm:text-xl">
                Langsung ke Dev
              </p>
            </div>
          </div>
        </section>

        {/* ============================================================
            PAIN -> GAIN STRIP (Kenapa Bisnis Butuh Ini)
        ============================================================ */}
        <section className="border-t border-[#E2E0D8] bg-[#ECEAE2]/60 py-14 sm:py-18">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="font-mono-label text-xs font-medium text-[#1F4E3D]">
                Kenapa Banyak Usaha Mulai Beralih?
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
                Biar kamu fokus jualan, bukan habis waktu ngurus hal manual.
              </h2>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {PAIN_POINTS.map((item, idx) => (
                <div
                  key={idx}
                  className="flex min-w-0 flex-col justify-between rounded-2xl border border-[#DFDDD4] bg-white p-5"
                >
                  <div>
                    <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-[#9A5B47]">
                      Masalah Umum
                    </span>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#61605A]">{item.before}</p>
                  </div>
                  <div className="mt-4 border-t border-[#ECEAE2] pt-4">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#1F4E3D]">
                      Setelah Pakai Sistem
                    </span>
                    <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#141413]">
                      {item.after}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            01 / KARYA & STUDI KASUS
        ============================================================ */}
        <section id="karya" className="border-t border-[#E2E0D8] py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="font-mono-label text-xs font-medium text-[#1F4E3D]">
                  01 / Karya & Konsep
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#141413] sm:text-4xl">
                  Proyek nyata yang pernah dibangun & konsep siap pakai.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#61605A]">
                Dari aplikasi teknisi lapangan, absensi GPS, hingga website kafe & booking. Klik
                kartu mana saja untuk lihat studi kasus dan estimasinya.
              </p>
            </div>

            {/* Category Filter (Horizontal Scrollable on Mobile) */}
            <div className="no-scrollbar mt-6 flex w-full max-w-full gap-2 overflow-x-auto pb-2 sm:mt-8 sm:flex-wrap sm:overflow-visible sm:pb-0">
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                      active
                        ? 'border-[#141413] bg-[#141413] text-[#F5F4EF]'
                        : 'border-[#DDDCD4] bg-white text-[#61605A] hover:border-[#141413] hover:text-[#141413]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            {/* Projects Grid */}
            <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:gap-6 md:grid-cols-2">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className="group flex w-full min-w-0 cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E0D8] bg-white p-4 transition duration-200 hover:border-[#141413]/40 hover:shadow-[0_12px_30px_rgba(20,20,19,0.06)] sm:p-6"
                >
                  <div className="min-w-0">
                    <ProjectVisual project={project} />

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[10.5px] font-medium uppercase tracking-wider ${
                          project.status === 'live'
                            ? 'bg-[#E5EFEA] text-[#1F4E3D]'
                            : 'bg-[#ECEAE2] text-[#4C4B46]'
                        }`}
                      >
                        {project.status === 'live' ? '● Live Project' : 'Konsep Siap Bangun'}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#61605A]">
                        {project.industry}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-[#141413] transition group-hover:text-[#1F4E3D]">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-[#61605A]">{project.subtitle}</p>
                    <p className="mt-3 text-sm leading-relaxed text-[#42423E]">{project.summary}</p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#ECEAE2] pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded bg-[#F5F4EF] px-2 py-0.5 font-mono text-[10.5px] text-[#61605A]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#141413] transition group-hover:text-[#1F4E3D]">
                      Lihat Detail
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            02 / PAKET & KISARAN HARGA (High-Conversion Pricing)
        ============================================================ */}
        <section id="paket" className="border-t border-[#E2E0D8] bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="font-mono-label text-xs font-medium text-[#1F4E3D]">
                  02 / Paket & Estimasi
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#141413] sm:text-4xl">
                  Harga transparan, disesuaikan sama kebutuhan usahamu.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#61605A]">
                Biar nggak nebak-nebak sebelum ngechat. Semua harga di bawah bisa fleksibel
                menyesuaikan jumlah fitur & kompleksitasnya.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {PRICING_TIERS.map((tier) => (
                <div
                  key={tier.id}
                  className={`flex min-w-0 flex-col justify-between rounded-2xl border p-5 sm:p-7 ${
                    tier.highlighted
                      ? 'border-[#141413] bg-[#141413] text-[#F5F4EF] shadow-xl'
                      : 'border-[#E2E0D8] bg-[#F5F4EF] text-[#141413]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                          tier.highlighted
                            ? 'bg-[#1F4E3D] text-[#D8EFE5]'
                            : 'bg-[#E5E3DB] text-[#4C4B46]'
                        }`}
                      >
                        {tier.tag}
                      </span>
                      <span
                        className={`font-mono text-[11px] ${
                          tier.highlighted ? 'text-[#A6A59E]' : 'text-[#61605A]'
                        }`}
                      >
                        {tier.duration}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold">{tier.name}</h3>
                    <p className="mt-2 font-display text-3xl font-extrabold tracking-tight">
                      {tier.price}
                    </p>
                    <p
                      className={`mt-3 text-sm leading-relaxed ${
                        tier.highlighted ? 'text-[#B8B7B0]' : 'text-[#585751]'
                      }`}
                    >
                      {tier.desc}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-current/10 pt-5">
                      {tier.items.map((it, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm">
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              tier.highlighted ? 'text-[#9FC5B6]' : 'text-[#1F4E3D]'
                            }`}
                          />
                          <span className={tier.highlighted ? 'text-[#E6E5DF]' : 'text-[#2B2B29]'}>
                            {it}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={getWhatsAppLink(tier.waMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition ${
                      tier.highlighted
                        ? 'bg-[#F5F4EF] text-[#141413] hover:bg-white'
                        : 'bg-[#141413] text-[#F5F4EF] hover:bg-[#1F4E3D]'
                    }`}
                  >
                    Tanya Paket Ini via WA
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              ))}
            </div>

            {/* Guarantee Bar */}
            <div className="mt-8 grid gap-4 rounded-2xl border border-[#E2E0D8] bg-[#F5F4EF] p-5 sm:grid-cols-3">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 shrink-0 text-[#1F4E3D]" />
                <span className="text-xs font-medium text-[#3D3C38] sm:text-sm">
                  Garansi perbaikan bug setelah rilis
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 shrink-0 text-[#1F4E3D]" />
                <span className="text-xs font-medium text-[#3D3C38] sm:text-sm">
                  Update progres rutin setiap minggu
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Sparkles className="h-5 w-5 shrink-0 text-[#1F4E3D]" />
                <span className="text-xs font-medium text-[#3D3C38] sm:text-sm">
                  Bisa cicil bertahap (DP & pelunasan)
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            03 / FOKUS LAYANAN (Editorial Numbered Rows)
        ============================================================ */}
        <section id="layanan" className="border-t border-[#E2E0D8] py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <p className="font-mono-label text-xs font-medium text-[#1F4E3D]">03 / Fokus Layanan</p>
            <h2 className="mt-2 max-w-2xl font-display text-3xl font-bold tracking-tight text-[#141413] sm:text-4xl">
              Apa aja yang bisa kita buatin di Karsa Labs?
            </h2>

            <div className="mt-10 divide-y divide-[#DFDDD4] border-y border-[#DFDDD4]">
              {SERVICES.map((srv) => (
                <div
                  key={srv.num}
                  className="grid gap-4 py-8 md:grid-cols-12 md:items-start md:gap-8"
                >
                  <div className="font-mono text-sm font-medium text-[#1F4E3D] md:col-span-2">
                    {srv.num} /
                  </div>
                  <div className="md:col-span-4">
                    <h3 className="font-display text-xl font-bold tracking-tight text-[#141413]">
                      {srv.title}
                    </h3>
                  </div>
                  <div className="md:col-span-6">
                    <p className="text-sm leading-relaxed text-[#52514C] sm:text-[15px]">
                      {srv.desc}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {srv.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[#E2E0D8] bg-white px-2.5 py-1 font-mono text-[11px] text-[#61605A]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            04 / CARA KERJA
        ============================================================ */}
        <section id="cara-kerja" className="border-t border-[#E2E0D8] py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <p className="font-mono-label text-xs font-medium text-[#1F4E3D]">
                  04 / Cara Kerja
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#141413] sm:text-4xl">
                  Alur kerja simpel, transparan, dan anti ribet.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#61605A]">
                  Nggak perlu takut soal istilah teknis atau biaya tiba-tiba membengkak. Semua
                  dibahas jelas di awal biar sama-sama tenang.
                </p>
                <div className="mt-6 overflow-hidden rounded-2xl border border-[#E2E0D8] bg-white">
                  <img
                    src="/assets/wireframe.jpg"
                    alt="Proses sketsa wireframe Karsa Labs"
                    className="h-60 w-full object-cover object-left-bottom"
                    loading="lazy"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                {STEPS.map((step) => (
                  <div
                    key={step.num}
                    className="min-w-0 rounded-2xl border border-[#E2E0D8] bg-white p-5 sm:p-6"
                  >
                    <span className="font-mono text-2xl font-medium text-[#1F4E3D]">
                      {step.num}
                    </span>
                    <h3 className="mt-3 font-display text-lg font-bold text-[#141413]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#61605A]">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            05 / FAQ
        ============================================================ */}
        <section id="faq" className="border-t border-[#E2E0D8] py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <p className="font-mono-label text-xs font-medium text-[#1F4E3D]">05 / Tanya Jawab</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#141413] sm:text-4xl">
              Yang paling sering ditanyain sebelum mulai.
            </h2>

            <div className="mt-8 divide-y divide-[#DFDDD4] border-y border-[#DFDDD4]">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx} className="py-5">
                    <button
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-4 text-left"
                    >
                      <span className="font-display text-base font-bold text-[#141413] sm:text-lg">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#61605A] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#1F4E3D]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-3 pr-8 text-sm leading-relaxed text-[#52514C]">{item.a}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============================================================
            CLOSING CTA (Forest Green)
        ============================================================ */}
        <section id="mulai" className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
          <div className="rounded-3xl bg-[#1F4E3D] px-6 py-12 text-[#F5F4EF] sm:px-12 sm:py-16">
            <div className="max-w-2xl">
              <p className="font-mono-label text-xs font-medium text-[#9FC5B6]">
                Konsultasi Gratis
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Punya ide atau kerjaan manual di usaha yang pengen dirapiin?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#D4E6DF] sm:text-base">
                Ceritain aja dulu kebutuhannya lewat WhatsApp atau email. Tanya-tanya estimasi dulu
                nggak masalah—cocok kita gas, belum cocok tetep santai.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                <a
                  href={waMainLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F5F4EF] px-6 py-3.5 text-sm font-bold text-[#141413] transition hover:bg-white sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4 text-[#1F4E3D]" />
                  Chat WhatsApp ({CONTACT.whatsappDisplay})
                </a>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#F5F4EF]/30 px-5 py-3.5 text-sm font-semibold text-[#F5F4EF] transition hover:border-[#F5F4EF] sm:w-auto"
                >
                  <Mail className="h-4 w-4" />
                  {CONTACT.email}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ============================================================
          FOOTER
      ============================================================ */}
      <footer className="border-t border-[#E2E0D8] pb-24 pt-10 sm:py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
          <div className="flex items-center gap-2.5">
            <img
              src="/brand/logo-mark-dark.svg"
              alt="Karsa Labs"
              className="h-7 w-7 rounded-full"
            />
            <div>
              <p className="font-display text-sm font-extrabold text-[#141413]">
                karsa labs<span className="text-[#1F4E3D]">.</span>
              </p>
              <p className="text-xs text-[#61605A]">Web, App & Software Studio</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#61605A]">
            <a
              href={CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition hover:text-[#141413]"
            >
              Instagram {CONTACT.handle}
              <ArrowUpRight className="h-3 w-3" />
            </a>
            <a
              href={CONTACT.threadsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition hover:text-[#141413]"
            >
              Threads {CONTACT.handle}
              <ArrowUpRight className="h-3 w-3" />
            </a>
            <a href={`mailto:${CONTACT.email}`} className="transition hover:text-[#141413]">
              {CONTACT.email}
            </a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp CTA */}
      <a
        href={waMainLink}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#1F4E3D] px-4 py-3 text-xs font-bold text-white shadow-lg transition hover:scale-[1.02] hover:bg-[#173C2F]"
        aria-label="Chat WhatsApp Karsa Labs"
      >
        <MessageCircle className="h-4 w-4" />
        <span className="hidden sm:inline">Tanya via WA</span>
      </a>

      {/* Detail Modal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
