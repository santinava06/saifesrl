import { useState } from 'react'
import {
  ArrowDownRight, ArrowRight, Camera as Instagram, Check, Factory,
  Leaf, Mail, MapPin, Menu, PackageCheck, Phone, Recycle, ShieldCheck, X,
} from 'lucide-react'

const products = [
  { number: '01', name: 'Bolsas para alimentos', description: 'Soluciones para envasado, conservación y comercialización, adaptadas a cada producto y proceso.', tag: 'Producción industrial', icon: PackageCheck, tone: 'orange' },
  { number: '02', name: 'Envases alimenticios', description: 'Envases funcionales y confiables para proteger el producto y acompañarlo hasta el consumidor.', tag: 'Calidad constante', icon: ShieldCheck, tone: 'cream' },
  { number: '03', name: 'Desarrollos a medida', description: 'Trabajamos junto a productores y empresas alimenticias para resolver necesidades específicas.', tag: 'Hecho para tu negocio', icon: Factory, tone: 'dark' },
]

function BrandMark() {
  return <a href="#inicio" aria-label="SAIFE Industrias Plásticas — inicio">
<img src="/saife-logo-v2.svg" className="h-[50px] w-auto" alt="SAIFE Industrias Plásticas" />  </a>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return <main className="overflow-hidden bg-paper text-ink">
    <header className="absolute inset-x-0 top-0 z-50 px-4 pt-4 lg:px-8 lg:pt-6">
      <div className="mx-auto flex h-[74px] max-w-[1380px] items-center justify-between rounded-[1.35rem] border border-white/10 bg-ink/95 px-5 shadow-2xl shadow-ink/15 backdrop-blur lg:px-7">
        <BrandMark />
        <nav className="hidden items-center gap-8 text-sm font-semibold text-white/70 lg:flex" aria-label="Navegación principal">
          <a className="nav-link" href="#empresa">Empresa</a>
          <a className="nav-link" href="#productos">Productos</a>
          <a className="nav-link" href="#calidad">Calidad</a>
        </nav>
        <a href="#contacto" className="hidden items-center gap-3 rounded-full bg-lime px-5 py-3 text-sm font-extrabold text-ink transition hover:-translate-y-0.5 lg:flex">Hablemos <ArrowRight size={16} /></a>
        <button onClick={() => setMenuOpen(!menuOpen)} className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white lg:hidden" aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen} aria-controls="menu-movil">{menuOpen ? <X /> : <Menu />}</button>
      </div>
      {menuOpen && <nav id="menu-movil" className="mx-auto mt-2 max-w-[1380px] rounded-2xl bg-ink px-6 py-4 text-white shadow-xl lg:hidden">{['Empresa', 'Productos', 'Calidad', 'Contacto'].map(item => <a onClick={() => setMenuOpen(false)} key={item} className="block border-b border-white/10 py-4 font-semibold last:border-0" href={`#${item.toLowerCase()}`}>{item}</a>)}</nav>}
    </header>

    <section id="inicio" className="relative min-h-[860px] px-6 pb-14 pt-32 lg:px-12 lg:pb-20 lg:pt-40">
      <div className="hero-orb absolute -left-40 top-40 h-[420px] w-[420px] rounded-full bg-lime/15 blur-3xl" />
      <div className="relative mx-auto grid min-h-[690px] max-w-[1344px] gap-12 lg:grid-cols-[1.02fr_.98fr] lg:items-center">
        <div className="relative z-10 reveal-up">
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-ink/15 bg-white/60 px-4 py-2 text-[.68rem] font-extrabold uppercase tracking-[.18em]"><span className="h-2 w-2 rounded-full bg-lime" /> Tafí Viejo · Tucumán</div>
          <h1 className="max-w-[760px] text-[clamp(3.9rem,7.1vw,7.7rem)] font-black leading-[.83] tracking-[-.075em]">Plásticos que<br />impulsan<br /><span className="text-lime-dark">industrias.</span></h1>
          <div className="mt-10 grid max-w-2xl gap-8 border-t border-ink/20 pt-7 sm:grid-cols-[1fr_auto] sm:items-end">
            <p className="max-w-md text-lg leading-relaxed text-ink/64">Fabricamos bolsas, envases y soluciones plásticas para la industria alimenticia desde hace más de cinco décadas.</p>
            <a href="#productos" className="group inline-flex items-center gap-4 font-extrabold">Explorar soluciones <span className="grid h-11 w-11 place-items-center rounded-full bg-ink text-white transition group-hover:rotate-45 group-hover:bg-lime group-hover:text-ink"><ArrowDownRight size={19} /></span></a>
          </div>
        </div>

        <div className="relative min-h-[510px] lg:min-h-[650px]">
          <div className="absolute inset-0 overflow-hidden rounded-[2rem_9rem_2rem_2rem] bg-ink lg:rounded-[2.5rem_12rem_2.5rem_2.5rem]">
            <img src="/saife-factory-pro.webp" alt="Planta industrial de SAIFE en plena producción" width={1442} height={1091} fetchPriority="high" decoding="async" className="h-full w-full object-cover object-[46%_center] transition duration-700 hover:scale-[1.025]" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
          </div>
          <div className="absolute -left-4 bottom-8 w-44 rounded-3xl bg-lime p-6 shadow-xl lg:-left-12 lg:w-52 lg:p-7"><strong className="block text-5xl font-black tracking-[-.06em]">50+</strong><span className="mt-2 block text-sm font-bold leading-snug">años haciendo industria en Tucumán</span></div>
          <div className="absolute right-4 top-5 grid h-28 w-28 place-items-center rounded-full border border-white/60 bg-white/15 text-center text-[.62rem] font-extrabold uppercase tracking-[.16em] text-white backdrop-blur-md lg:right-7 lg:top-8 lg:h-32 lg:w-32">Industria<br />argentina</div>
        </div>
      </div>
    </section>

    <div className="marquee border-y border-ink/15 bg-white py-5" aria-label="Capacidades principales"><div className="marquee-track flex w-max items-center gap-8 text-sm font-black uppercase tracking-[.15em]">{[...Array(2)].flatMap(() => ['Industria alimenticia', 'Bolsas', 'Envases', 'Biodegradabilidad certificada', 'Desarrollos a medida']).map((item, i) => <span key={`${item}-${i}`} className="flex items-center gap-8"><span>{item}</span><span className="text-lime">✦</span></span>)}</div></div>

    <section id="empresa" className="bg-ink px-6 py-24 text-white lg:px-12 lg:py-36">
      <div className="mx-auto grid max-w-[1344px] gap-16 lg:grid-cols-[.72fr_1.28fr]">
        <div>
          <p className="eyebrow text-lime">Nuestra historia</p>
          <figure className="founder-portrait relative mt-8 max-w-sm overflow-hidden rounded-[9rem_9rem_1.5rem_1.5rem] border border-white/15 bg-white/5 p-2">
            <div className="overflow-hidden rounded-[8.5rem_8.5rem_1rem_1rem]"><img src="/antonio-saife-fundador.webp" alt="Antonio Saife, fundador de SAIFE" width={1280} height={1600} loading="lazy" decoding="async" className="aspect-[.82] w-full object-cover object-[center_18%] grayscale-[.25] contrast-[1.08] saturate-[.72] sepia-[.12]" /></div>
            <figcaption className="absolute inset-x-4 bottom-4 rounded-xl bg-ink/88 px-5 py-4 backdrop-blur"><strong className="block text-lg font-black text-white">Antonio Saife</strong><span className="mt-1 block text-xs font-bold uppercase tracking-[.14em] text-lime">Fundador de la empresa</span></figcaption>
          </figure>
          <p className="mt-7 max-w-sm leading-relaxed text-white/50">El origen de una empresa familiar que creció junto a sus clientes y a la industria de la región.</p>
        </div>
        <div>
          <h2 className="text-[clamp(2.8rem,5.2vw,5.8rem)] font-black leading-[.94] tracking-[-.055em]">Conocemos la industria.<br /><span className="text-white/40">Entendemos el alimento.</span></h2>
          <div className="mt-14 grid gap-7 md:grid-cols-2">
            <p className="text-xl font-semibold leading-relaxed">Desde Tafí Viejo fabricamos y comercializamos productos plásticos principalmente para empresas alimenticias.</p>
            <p className="leading-relaxed text-white/55">Adaptamos bolsas, envases y otros desarrollos a las características de cada producto, proceso y presentación.</p>
          </div>
          <div className="mt-14 grid overflow-hidden rounded-[2rem] border border-white/15 md:grid-cols-[1fr_1.4fr]">
            <div className="bg-lime p-8 text-ink lg:p-10"><Leaf size={35} /><strong className="mt-14 block text-2xl font-black">Biodegradabilidad certificada</strong></div>
            <div className="p-8 lg:p-10"><p className="eyebrow text-white/50">Una decisión concreta</p><p className="mt-7 text-lg leading-relaxed text-white/70">Trabajamos con estándares orientados a la calidad, la innovación y el compromiso con el medio ambiente.</p></div>
          </div>
        </div>
      </div>
    </section>

    <section id="productos" className="px-6 py-24 lg:px-12 lg:py-36">
      <div className="mx-auto max-w-[1344px]">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"><div><p className="eyebrow">Lo que hacemos</p><h2 className="mt-5 text-[clamp(3rem,5.7vw,6.3rem)] font-black leading-[.88] tracking-[-.06em]">Un producto.<br />Una solución.</h2></div><p className="max-w-md text-lg leading-relaxed text-ink/65">No vendemos una respuesta genérica. Entendemos el uso y fabricamos la solución adecuada.</p></div>
        <figure className="mt-16 grid overflow-hidden rounded-[2rem] bg-ink text-white lg:min-h-[480px] lg:grid-cols-[1.35fr_.65fr] lg:rounded-[3rem]">
          <div className="relative min-h-[360px] overflow-hidden lg:min-h-full"><img src="/saife-process-pro.webp" alt="Operario de SAIFE supervisando la fabricación de film plástico" width={1444} height={1089} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover object-center" /><div className="absolute inset-0 bg-gradient-to-r from-transparent to-ink/15" /></div>
          <figcaption className="flex flex-col justify-between p-8 lg:p-12"><span className="eyebrow text-lime">Producción propia</span><div className="mt-16"><strong className="block text-3xl font-black leading-tight tracking-[-.035em]">Fabricamos en Tafí Viejo.</strong><p className="mt-5 leading-relaxed text-white/55">Con experiencia, capacidad productiva y conocimiento de cada etapa del proceso.</p></div></figcaption>
        </figure>
        <div className="mt-5 grid gap-5 lg:grid-cols-3">
          {products.map(({ number, name, description, tag, icon: Icon, tone }) => <article key={name} className={`product-bento group flex min-h-[480px] flex-col justify-between rounded-[2rem] p-8 lg:p-10 ${tone === 'orange' ? 'bg-lime text-ink' : tone === 'dark' ? 'bg-ink text-white' : 'border border-ink/15 bg-white text-ink'}`}>
            <div className="flex items-start justify-between"><span className="text-xs font-black tracking-[.2em] opacity-80">{number}</span><span className={`grid h-14 w-14 place-items-center rounded-full ${tone === 'dark' ? 'bg-white/10 text-lime' : 'bg-ink text-white'}`}><Icon size={25} strokeWidth={1.7} /></span></div>
            <div><span className="rounded-full border border-current/20 px-3 py-1.5 text-[.63rem] font-extrabold uppercase tracking-[.14em] opacity-80">{tag}</span><h3 className="mt-6 text-4xl font-black leading-[.97] tracking-[-.04em]">{name}</h3><p className="mt-5 leading-relaxed opacity-80">{description}</p><div className="mt-8 h-px w-full bg-current opacity-15" /></div>
          </article>)}
        </div>
      </div>
    </section>

    <section className="px-6 pb-24 lg:px-12 lg:pb-36">
      <div className="mx-auto grid max-w-[1344px] overflow-hidden rounded-[2rem] bg-ink text-white lg:min-h-[580px] lg:grid-cols-[1.05fr_.95fr] lg:rounded-[3rem]">
        <div className="relative min-h-[390px] overflow-hidden lg:min-h-full">
          <img src="/saife-investment-pro.webp" alt="Nuevo equipamiento industrial llegando a la planta de SAIFE" width={1572} height={1001} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/35 to-transparent" />
          <span className="absolute bottom-6 left-6 rounded-full bg-white/85 px-4 py-2 text-xs font-extrabold uppercase tracking-[.14em] text-ink backdrop-blur">Inversión productiva</span>
        </div>
        <div className="flex flex-col justify-center p-8 lg:p-14"><p className="eyebrow text-lime">Seguimos creciendo</p><h2 className="mt-6 text-[clamp(2.8rem,4.8vw,5.1rem)] font-black leading-[.91] tracking-[-.055em]">Más capacidad para nuevos desafíos.</h2><p className="mt-8 max-w-lg text-lg leading-relaxed text-white/58">Incorporamos equipamiento y tecnología para ampliar nuestra capacidad productiva y acompañar el crecimiento de nuestros clientes.</p></div>
      </div>
    </section>

    <section id="calidad" className="px-6 pb-24 lg:px-12 lg:pb-36">
      <div className="relative mx-auto overflow-hidden rounded-[2rem] bg-white px-7 py-12 shadow-[0_30px_90px_rgba(32,27,24,.08)] lg:max-w-[1344px] lg:rounded-[3rem] lg:px-14 lg:py-20">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:items-end"><div><p className="eyebrow text-lime-dark">Por qué SAIFE</p><h2 className="mt-5 text-[clamp(2.7rem,4.8vw,5rem)] font-black leading-[.94] tracking-[-.05em]">Una relación que se construye.</h2></div><p className="max-w-xl text-lg leading-relaxed text-ink/65">Acompañamos el crecimiento de marcas provinciales y nacionales con experiencia, capacidad productiva y conocimiento del sector.</p></div>
        <div className="mt-16 grid border-l border-t border-ink/15 sm:grid-cols-2 lg:grid-cols-4">{[['50+', 'años de trayectoria'], ['Food', 'especialistas del sector'], ['AR', 'alcance nacional'], ['1:1', 'desarrollo cercano']].map(([value, label]) => <div key={label} className="border-b border-r border-ink/15 p-7"><strong className="block text-4xl font-black text-lime-dark">{value}</strong><span className="mt-2 block text-sm text-ink/65">{label}</span></div>)}</div>
        <div className="mt-10 flex flex-wrap gap-x-9 gap-y-4 text-sm font-bold text-ink/65">{['Calidad', 'Innovación', 'Adaptabilidad', 'Compromiso ambiental'].map(item => <span key={item} className="flex items-center gap-2"><Check size={16} className="text-lime-dark" />{item}</span>)}</div>
      </div>
    </section>

    <section id="contacto" className="bg-lime px-6 py-10 lg:px-12 lg:py-14">
      <div className="mx-auto grid max-w-[1344px] overflow-hidden rounded-[2rem] bg-ink text-white lg:grid-cols-[1.2fr_.8fr] lg:rounded-[3rem]">
        <div className="p-8 lg:p-14"><p className="eyebrow text-lime">El próximo envase</p><h2 className="mt-7 text-[clamp(3rem,5.5vw,6.2rem)] font-black leading-[.86] tracking-[-.065em]">Empieza con una conversación.</h2></div>
        <div className="flex flex-col justify-between border-t border-white/15 p-8 lg:border-l lg:border-t-0 lg:p-12"><p className="text-lg leading-relaxed text-white/58">Contanos sobre tu producto. Podemos ayudarte a encontrar una solución eficiente y de calidad.</p><a href="mailto:industriasplasticas.saife@gmail.com" className="mt-12 flex items-center justify-between rounded-full bg-lime px-6 py-4 font-extrabold text-ink transition hover:scale-[1.02]">Escribir a SAIFE <ArrowRight size={19} /></a></div>
      </div>
    </section>

    <footer className="bg-lime px-6 pb-10 pt-14 text-ink lg:px-12">
      <div className="mx-auto max-w-[1344px]"><div className="grid gap-10 border-b border-ink/20 pb-12 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl bg-ink p-4"><BrandMark /></div>
        <div><p className="footer-title-dark">Contacto</p><a className="footer-link-dark" href="tel:+543814617668"><Phone size={15} /> 0381 461 7668</a><a className="footer-link-dark" href="tel:+543814615370"><Phone size={15} /> 0381 461 5370</a><a className="footer-link-dark break-all" href="mailto:industriasplasticas.saife@gmail.com"><Mail size={15} /> industriasplasticas.saife@gmail.com</a></div>
        <div><p className="footer-title-dark">Planta</p><p className="footer-link-dark"><MapPin size={15} /> Fredy Rojas y Ciprés<br />Lomas de Tafí, Tafí Viejo, Tucumán</p></div>
        <div><p className="footer-title-dark">Industria responsable</p><p className="footer-link-dark"><Recycle size={16} /> Biodegradabilidad certificada</p><a className="footer-link-dark" href="https://www.instagram.com/saifesrl/" target="_blank" rel="noopener noreferrer"><Instagram size={16} /> Instagram</a></div>
      </div><div className="flex flex-col gap-3 pt-6 text-xs font-semibold text-ink/80 sm:flex-row sm:justify-between"><span>© 2026 SAIFE SRL</span><span>Industria familiar argentina</span></div></div>
    </footer>
  </main>
}

export default App
