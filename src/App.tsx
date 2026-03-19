/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, useCallback } from 'react';
import { 
  Phone, 
  MessageCircle, 
  Menu, 
  X, 
  Star, 
  MapPin, 
  Clock, 
  Mail, 
  Instagram, 
  Facebook, 
  ChevronDown,
  Droplets,
  Sparkles,
  Wrench,
  Zap,
  CircleCheck,
  ShieldCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const NAV_LINKS = [
  { name: 'Nosotros', href: '#about' },
  { name: 'Servicios', href: '#services' },
  { name: 'Galería', href: '#gallery' },
  { name: 'Reseñas', href: '#reviews' },
  { name: 'Contacto', href: '#contact' },
];

const SERVICES = [
  {
    icon: <Droplets className="w-6 h-6" />,
    title: 'Lavado Exterior',
    desc: 'Limpieza completa de carrocería con productos de alta calidad. Eliminamos suciedad, barro, polvo y contaminantes ambientales.',
    price: 'Servicio estándar'
  },
  {
    icon: <Sparkles className="w-6 h-6" />,
    title: 'Lavado Interior',
    desc: 'Aspirado profundo de alfombras, limpieza de tapicería, salpicadero, paneles y cristales. Tu habitáculo impecable.',
    price: 'Disponible'
  },
  {
    icon: <Wrench className="w-6 h-6" />,
    title: 'Cambio de Aceite',
    desc: 'Mantenimiento del motor con lubricantes 10W-30 estándar. Consulta disponibilidad para viscosidades específicas según tu vehículo.',
    price: 'Consultar precio'
  },
  {
    icon: <Sparkles className="w-6 h-6" />,
    title: 'Lavado Completo',
    desc: 'Paquete integral: exterior, interior, llantas y tapetes. El tratamiento completo que tu auto necesita.',
    price: 'Paquete premium'
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: 'Limpieza de Llantas',
    desc: 'Desengrase profundo y brillo de neumáticos y rines. Presentación impecable en cada rueda, eliminando el polvo de frenos.',
    price: 'Incluido en paquetes'
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: 'Express Rápido',
    desc: 'Para quienes no tienen tiempo. Lavado eficiente en el menor tiempo posible sin sacrificar el resultado final.',
    price: 'Servicio express'
  }
];

const REVIEWS = [
  {
    name: 'Fer G',
    initial: 'F',
    color: 'bg-green-500',
    tag: 'Local Guide · 166 opiniones',
    stars: 5,
    text: 'Excelente lugar para llevar a lavar a tu bebé de 4 llantas. Me gusta mucho la atención y excelente servicio. Tu auto está en increíbles manos.',
    date: 'Hace 2 años'
  },
  {
    name: 'Carlos M.',
    initial: 'C',
    color: 'bg-sky-500',
    tag: '5 opiniones',
    stars: 5,
    text: 'Muy buen servicio, rápido y económico. El auto quedó impecable tanto por fuera como por dentro. Definitivamente vuelvo.',
    date: 'Hace 6 meses'
  },
  {
    name: 'María José L.',
    initial: 'M',
    color: 'bg-purple-500',
    tag: '12 opiniones',
    stars: 4,
    text: 'El servicio es ágil, ideal para cuando no tengo mucho tiempo. El auto queda limpio y el precio es razonable para Quito.',
    date: 'Hace 3 meses'
  }
];

const GALLERY = [
  'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=800&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=500&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=500&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1594502184342-2e12f877aa73?w=500&q=80&auto=format&fit=crop'
];

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'success'>('idle');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('success');
    setTimeout(() => setFormStatus('idle'), 5000);
  };

  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-dark/95 backdrop-blur-xl shadow-2xl py-3' 
            : 'bg-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <a href="#" className="font-head text-2xl font-extrabold tracking-tight">
            Car<span className="text-sky-brand">Wash</span> Center
          </a>

          <ul className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.name}>
                <a 
                  href={link.href} 
                  className="text-sm font-medium text-white/70 hover:text-sky-brand transition-colors uppercase tracking-widest"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden lg:flex items-center gap-4">
            <a 
              href="tel:022403317" 
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/20 text-sm font-semibold hover:border-sky-brand hover:text-sky-brand transition-all"
            >
              <Phone className="w-4 h-4" /> (02) 240-3317
            </a>
            <a 
              href="https://wa.me/593022403317" 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#25D366] text-white text-sm font-semibold hover:bg-[#1ebe5c] transition-all shadow-lg shadow-green-500/20"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp
            </a>
          </div>

          <button 
            className="lg:hidden p-2 text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-dark2 pt-24 px-6 flex flex-col gap-6 lg:hidden"
          >
            {NAV_LINKS.map((link) => (
              <a 
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-head text-3xl font-bold border-b border-white/10 pb-4"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="https://wa.me/593022403317"
              className="mt-4 flex items-center justify-center gap-3 bg-[#25D366] py-4 rounded-xl font-bold text-lg"
            >
              <MessageCircle /> WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="hero" className="relative h-screen flex items-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: `linear-gradient(135deg, rgba(9,14,26,0.95) 0%, rgba(9,14,26,0.75) 50%, rgba(9,14,26,0.92) 100%), url('https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=1600&q=80&auto=format&fit=crop')` 
          }}
        />
        <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_80%_60%_at_70%_40%,rgba(14,165,233,0.18)_0%,transparent_65%)]" />
        <div className="absolute inset-0 z-0 opacity-5" style={{ backgroundImage: 'linear-gradient(rgba(14,165,233,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(14,165,233,0.4) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

        <div className="container mx-auto px-6 relative z-10 pt-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-2 h-2 rounded-full bg-aqua animate-pulse shadow-[0_0_12px_rgba(6,214,160,0.8)]" />
              <span className="text-xs font-bold tracking-widest text-aqua uppercase">Quito, Ecuador · El Labrador</span>
            </div>
            <h1 className="font-head text-5xl md:text-7xl lg:text-8xl font-extrabold leading-[0.9] tracking-tight mb-8">
              Tu auto merece<br />
              <span className="text-sky-brand text-stroke-sky">lo mejor.</span>
            </h1>
            <p className="text-lg md:text-xl text-white/60 font-light leading-relaxed max-w-2xl mb-10">
              Lavado profesional, cambio de aceite y cuidado integral de tu vehículo. Rápido, confiable y con más de 73 clientes satisfechos en Quito.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#services" className="px-8 py-4 bg-sky-brand text-dark font-bold rounded-xl hover:bg-sky-brand-light transition-all hover:-translate-y-1 shadow-xl shadow-sky-brand/30">
                Ver servicios ↓
              </a>
              <a href="#contact" className="px-8 py-4 border border-white/20 font-bold rounded-xl hover:border-sky-brand hover:text-sky-brand transition-all">
                Cómo llegar
              </a>
            </div>

            <div className="flex flex-wrap gap-6 mt-16">
              {[
                { label: 'Google Rating', value: '4.4★' },
                { label: 'Clientes felices', value: '73+' },
                { label: 'Hasta las 6 PM', value: 'Abierto' },
              ].map((badge) => (
                <div key={badge.label} className="bg-white/5 border border-white/10 backdrop-blur-md rounded-xl px-6 py-4">
                  <div className="font-head text-2xl font-extrabold text-sky-brand">{badge.value}</div>
                  <div className="text-[10px] uppercase tracking-widest text-muted mt-1">{badge.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-[10px] uppercase tracking-[0.2em] text-muted">Scroll</span>
          <div className="w-5 h-8 border-2 border-white/20 rounded-full relative">
            <motion.div 
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-2 bg-sky-brand rounded-full absolute top-1.5 left-1/2 -translate-x-1/2"
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-dark2">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=700&q=80&auto=format&fit=crop" 
                  alt="Lavado de autos" 
                  className="w-full aspect-[4/3] object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -inset-4 border-2 border-sky-brand/20 rounded-[2rem] -z-0" />
              <div className="absolute -bottom-6 -right-6 bg-sky-brand text-dark p-6 rounded-2xl shadow-2xl shadow-sky-brand/40 text-center">
                <div className="font-head text-4xl font-extrabold leading-none">4.4★</div>
                <div className="text-[10px] font-bold uppercase tracking-wider opacity-80 mt-1">En Google Maps</div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-block px-4 py-1.5 rounded-full border border-sky-brand/20 bg-sky-brand/5 text-[10px] font-bold uppercase tracking-widest text-sky-brand mb-6">
                Sobre nosotros
              </div>
              <h2 className="font-head text-4xl md:text-5xl font-extrabold leading-tight mb-6">
                Cuidamos tu auto<br />como si fuera nuestro
              </h2>
              <p className="text-muted text-lg leading-relaxed mb-8">
                Car Wash Center es un servicio de lavado profesional ubicado en el corazón de El Labrador, Quito. Nos especializamos en brindar un servicio rápido, cuidadoso y de alta calidad para todo tipo de vehículos.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-4 mb-10">
                {[
                  { icon: <Zap className="w-5 h-5" />, text: 'Servicio rápido sin filas' },
                  { icon: <ShieldCheck className="w-5 h-5" />, text: 'Productos seguros' },
                  { icon: <MapPin className="w-5 h-5" />, text: 'Ubicación central' },
                  { icon: <Droplets className="w-5 h-5" />, text: 'Agua a presión controlada' },
                ].map((feat, i) => (
                  <div key={i} className="flex items-center gap-3 bg-white/5 border border-white/5 p-4 rounded-xl">
                    <div className="text-sky-brand">{feat.icon}</div>
                    <span className="text-sm font-medium text-white/80">{feat.text}</span>
                  </div>
                ))}
              </div>

              <a href="#contact" className="inline-block px-8 py-4 bg-sky-brand text-dark font-bold rounded-xl hover:bg-sky-brand-light transition-all">
                Visítanos hoy
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-dark">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-block px-4 py-1.5 rounded-full border border-sky-brand/20 bg-sky-brand/5 text-[10px] font-bold uppercase tracking-widest text-sky-brand mb-6">
              Lo que hacemos
            </div>
            <h2 className="font-head text-4xl md:text-5xl font-extrabold mb-6">Nuestros Servicios</h2>
            <p className="text-muted text-lg leading-relaxed">
              Ofrecemos una gama completa de servicios para mantener tu vehículo limpio, protegido y en óptimas condiciones.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative bg-white/[0.03] border border-sky-brand/10 p-8 rounded-2xl hover:bg-sky-brand/5 hover:border-sky-brand/30 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-sky-brand to-aqua scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
                <div className="w-14 h-14 bg-sky-brand/10 rounded-xl flex items-center justify-center text-sky-brand mb-6">
                  {service.icon}
                </div>
                <h3 className="font-head text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-muted text-sm leading-relaxed mb-6">{service.desc}</p>
                <span className="inline-block px-3 py-1 bg-sky-brand/10 text-sky-brand text-[10px] font-bold uppercase tracking-wider rounded-md">
                  {service.price}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-navy">
        <div className="container mx-auto px-6">
          <div className="mb-16">
            <div className="inline-block px-4 py-1.5 rounded-full border border-sky-brand/20 bg-sky-brand/5 text-[10px] font-bold uppercase tracking-widest text-sky-brand mb-6">
              Galería
            </div>
            <h2 className="font-head text-4xl md:text-5xl font-extrabold mb-6">Nuestro trabajo en imágenes</h2>
            <p className="text-muted text-lg leading-relaxed max-w-2xl">
              Cada auto que pasa por Car Wash Center sale con un acabado impecable. Así luce nuestro trabajo.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="col-span-2 row-span-2 rounded-2xl overflow-hidden group relative">
              <img src={GALLERY[0]} alt="Gallery" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-sky-brand/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <span className="text-sm font-bold uppercase tracking-widest">Lavado completo</span>
              </div>
            </div>
            {GALLERY.slice(1).map((img, i) => (
              <div key={i} className="rounded-2xl overflow-hidden group relative aspect-square">
                <img src={img} alt="Gallery" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-sky-brand/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <span className="text-[10px] font-bold uppercase tracking-widest">Detalle</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-24 bg-dark2">
        <div className="container mx-auto px-6">
          <div className="mb-16">
            <div className="inline-block px-4 py-1.5 rounded-full border border-sky-brand/20 bg-sky-brand/5 text-[10px] font-bold uppercase tracking-widest text-sky-brand mb-6">
              Opiniones reales
            </div>
            <h2 className="font-head text-4xl md:text-5xl font-extrabold mb-6">Lo que dicen nuestros clientes</h2>
            <p className="text-muted text-lg leading-relaxed max-w-2xl">
              Opiniones verificadas de Google Maps de clientes reales que han visitado Car Wash Center.
            </p>
          </div>

          <div className="bg-white/[0.03] border border-sky-brand/10 rounded-2xl p-8 md:p-12 mb-12 flex flex-wrap items-center gap-12">
            <div className="text-center">
              <div className="font-head text-7xl font-extrabold text-sky-brand leading-none">4.4</div>
              <div className="flex justify-center gap-1 text-gold my-3">
                {[...Array(5)].map((_, i) => <Star key={i} className={`w-5 h-5 ${i < 4 ? 'fill-current' : ''}`} />)}
              </div>
              <div className="text-xs text-muted uppercase tracking-widest">Basado en 73 opiniones</div>
            </div>

            <div className="flex-1 min-w-[280px] space-y-3">
              {[
                { star: 5, pct: 55 },
                { star: 4, pct: 25 },
                { star: 3, pct: 10 },
                { star: 2, pct: 5 },
                { star: 1, pct: 5 },
              ].map((bar) => (
                <div key={bar.star} className="flex items-center gap-4">
                  <span className="text-xs text-muted w-3">{bar.star}</span>
                  <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-gold rounded-full" style={{ width: `${bar.pct}%` }} />
                  </div>
                  <span className="text-[10px] text-muted w-8 text-right">{bar.pct}%</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-3">
              <span className="text-[10px] text-muted uppercase tracking-widest font-bold">Mencionado frecuentemente</span>
              <div className="flex flex-wrap gap-2">
                {['💰 Precios accesibles', '⚡ Servicio rápido', '🧹 Limpieza'].map(tag => (
                  <span key={tag} className="px-4 py-1.5 bg-sky-brand/10 border border-sky-brand/20 rounded-full text-xs text-white/80">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {REVIEWS.map((review, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/[0.03] border border-sky-brand/10 p-8 rounded-2xl relative hover:border-sky-brand/40 transition-all group"
              >
                <div className="absolute top-6 right-6 bg-white/5 px-2 py-1 rounded text-[10px] text-muted flex items-center gap-1">
                  <Star className="w-3 h-3 fill-current" /> Google
                </div>
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-12 h-12 rounded-full ${review.color} flex items-center justify-center font-bold text-dark text-xl`}>
                    {review.initial}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">{review.name}</h4>
                    <span className="text-[10px] text-muted">{review.tag}</span>
                  </div>
                </div>
                <div className="flex gap-1 text-gold mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className={`w-3 h-3 ${i < review.stars ? 'fill-current' : ''}`} />)}
                </div>
                <p className="text-white/70 text-sm leading-relaxed mb-6 italic">"{review.text}"</p>
                <div className="text-[10px] text-muted">{review.date}</div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a 
              href="https://maps.google.com/?q=Car+Wash+Center+Quito" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block px-8 py-3 border border-white/10 rounded-xl text-sm font-bold hover:bg-white/5 transition-all"
            >
              Ver todas las opiniones en Google Maps ↗
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-dark">
        <div className="container mx-auto px-6">
          <div className="mb-16">
            <div className="inline-block px-4 py-1.5 rounded-full border border-sky-brand/20 bg-sky-brand/5 text-[10px] font-bold uppercase tracking-widest text-sky-brand mb-6">
              Contacto
            </div>
            <h2 className="font-head text-4xl md:text-5xl font-extrabold mb-6">Visítanos o escríbenos</h2>
            <p className="text-muted text-lg leading-relaxed max-w-2xl">
              Estamos en El Labrador, Quito. Llámanos, escríbenos por WhatsApp o visítanos directamente.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <div className="space-y-6 mb-12">
                {[
                  { icon: <MapPin />, title: 'Dirección', content: 'Av. Galo Plaza Lasso, El Labrador E2-09\nQuito 170138, Ecuador' },
                  { icon: <Clock />, title: 'Horario de atención', content: 'Lunes a Sábado · Abierto hasta las 6:00 PM' },
                  { icon: <Phone />, title: 'Teléfono', content: '(02) 240-3317', link: 'tel:022403317' },
                  { icon: <Mail />, title: 'Correo electrónico', content: 'contacto@carwashcenter.ec', link: 'mailto:contacto@carwashcenter.ec' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-5 bg-white/[0.03] border border-sky-brand/10 p-6 rounded-2xl">
                    <div className="w-12 h-12 bg-sky-brand/10 rounded-xl flex items-center justify-center text-sky-brand shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h5 className="font-bold text-sm mb-1">{item.title}</h5>
                      {item.link ? (
                        <a href={item.link} className="text-muted text-sm hover:text-sky-brand transition-colors">{item.content}</a>
                      ) : (
                        <p className="text-muted text-sm whitespace-pre-line">{item.content}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <a 
                href="https://wa.me/593022403317" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-3 bg-[#25D366] py-5 rounded-2xl font-bold text-lg shadow-xl shadow-green-500/20 hover:bg-[#1ebe5c] transition-all mb-8"
              >
                <MessageCircle className="w-6 h-6" /> Escribir por WhatsApp
              </a>

              <div className="flex gap-4">
                {[
                  { icon: <Instagram />, href: '#' },
                  { icon: <Facebook />, href: '#' },
                  { icon: <MapPin />, href: 'https://maps.google.com/?q=Car+Wash+Center+Quito' },
                ].map((social, i) => (
                  <a key={i} href={social.href} className="w-12 h-12 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center hover:bg-sky-brand hover:text-dark transition-all">
                    {social.icon}
                  </a>
                ))}
              </div>

              <div className="mt-12 rounded-2xl overflow-hidden border border-white/10 h-[300px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.794!2d-78.48!3d-0.183!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91d59a2!2sCar%20Wash%20Center%20Quito!5e0!3m2!1ses!2sec!4v1"
                  className="w-full h-full border-none"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Mapa Car Wash Center Quito"
                />
              </div>
            </div>

            <div className="bg-white/[0.03] border border-sky-brand/10 p-10 rounded-3xl">
              <h3 className="font-head text-2xl font-bold mb-8">Envíanos un mensaje</h3>
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/50">Nombre</label>
                    <input type="text" required placeholder="Tu nombre" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-sky-brand transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/50">Teléfono</label>
                    <input type="tel" placeholder="0999 000 000" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-sky-brand transition-all" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/50">Correo electrónico</label>
                  <input type="email" required placeholder="tu@correo.com" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-sky-brand transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/50">Servicio de interés</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-sky-brand transition-all appearance-none">
                    <option value="" className="bg-dark2">Selecciona un servicio</option>
                    <option value="exterior" className="bg-dark2">Lavado Exterior</option>
                    <option value="interior" className="bg-dark2">Lavado Interior</option>
                    <option value="completo" className="bg-dark2">Lavado Completo</option>
                    <option value="aceite" className="bg-dark2">Cambio de Aceite</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/50">Mensaje</label>
                  <textarea rows={4} required placeholder="Cuéntanos en qué podemos ayudarte..." className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-sky-brand transition-all resize-none" />
                </div>
                
                <button type="submit" className="w-full bg-sky-brand text-dark font-bold py-4 rounded-xl hover:bg-sky-brand-light transition-all shadow-lg shadow-sky-brand/20">
                  Enviar mensaje ✉️
                </button>

                {formStatus === 'success' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-aqua/10 border border-aqua/30 text-aqua p-4 rounded-xl text-center text-sm font-medium"
                  >
                    ✅ ¡Mensaje enviado! Te contactaremos pronto.
                  </motion.div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#060a12] border-t border-white/5 py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div>
              <a href="#" className="font-head text-2xl font-extrabold tracking-tight mb-6 block">
                Car<span className="text-sky-brand">Wash</span> Center
              </a>
              <p className="text-muted text-sm leading-relaxed max-w-xs">
                Servicio profesional de lavado y mantenimiento de vehículos en El Labrador, Quito, Ecuador.
              </p>
              <div className="flex gap-3 mt-8">
                {[<Instagram />, <Facebook />, <MessageCircle />, <MapPin />].map((icon, i) => (
                  <a key={i} href="#" className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-muted hover:bg-sky-brand hover:text-dark transition-all">
                    {icon}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-8">Servicios</h4>
              <ul className="space-y-4">
                {['Lavado Exterior', 'Lavado Interior', 'Cambio de Aceite', 'Lavado Completo', 'Express Rápido'].map(item => (
                  <li key={item}><a href="#services" className="text-muted text-sm hover:text-sky-brand transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-8">Empresa</h4>
              <ul className="space-y-4">
                {['Sobre Nosotros', 'Galería', 'Reseñas', 'Contacto'].map(item => (
                  <li key={item}><a href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-muted text-sm hover:text-sky-brand transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-8">Contacto</h4>
              <ul className="space-y-4">
                <li className="text-muted text-sm">(02) 240-3317</li>
                <li className="text-muted text-sm">contacto@carwashcenter.ec</li>
                <li className="text-muted text-sm">Av. Galo Plaza Lasso E2-09</li>
                <li className="text-muted text-sm">Quito 170138, Ecuador</li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-xs text-muted">© 2025 Car Wash Center. Todos los derechos reservados.</p>
            <div className="flex gap-8">
              {['Privacidad', 'Términos', 'Legal'].map(item => (
                <a key={item} href="#" className="text-xs text-muted hover:text-sky-brand transition-colors">{item}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a 
        href="https://wa.me/593022403317" 
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center text-white text-3xl shadow-2xl shadow-green-500/40 hover:scale-110 transition-transform group animate-bounce"
      >
        <MessageCircle />
        <span className="absolute right-full mr-4 bg-dark2 border border-white/10 text-white text-xs font-bold px-4 py-2 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          ¡Escríbenos!
        </span>
      </a>
    </div>
  );
}
