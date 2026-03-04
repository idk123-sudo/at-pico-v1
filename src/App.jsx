import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  Phone, MapPin, Clock, Star, ArrowRight, Menu, X,
  Quote, Heart, ExternalLink, Plus, Minus, Maximize2, Search,
  Utensils, Wine, ChefHat, Leaf, Instagram, ArrowUpRight,
  ChevronLeft, ChevronRight
} from 'lucide-react';

const GOLD = '#C9A96E';
const GOLD_LIGHT = '#E8C98A';
const CREAM = '#F5EFE0';
const DARK = '#0A0A0A';
const DARK2 = '#111111';

const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);
  return isMobile;
};

const App = () => {
  const isMobile = useIsMobile();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeReview, setActiveReview] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [isMenuModalOpen, setIsMenuModalOpen] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [likedReviews, setLikedReviews] = useState(new Set());
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);

  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const reviewsRef = useRef(null);
  const contactRef = useRef(null);
  const hoursRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const heroParallax = useTransform(scrollYProgress, [0, 0.3], [0, isMobile ? -40 : -120]);

  const galleryImages = [
    'https://lh3.googleusercontent.com/gps-cs-s/AHVAwereUO2ouPrgO5vPIorRhETE0cINcOofW3o6SAGRrNSVcMoKcBOHMB7bpQSIx_Kb5XaANau054wRWuZuSo4_p9WRrbQj37lbIwwVbrixVsh2vVPANdi9Zb4r-OBHc5q3=s680-w680-h510-rw',
    'https://lh3.googleusercontent.com/gps-cs-s/AHVAwer_MMZBDhs03QYrjdP1tVUFrQh3Q4NG5atUjE3M_YroLlTrhclptQ0CNPeXPp_oCCsVAMJiOU0zOXvsTqh7QSxkMN7ErtaPoz2Uh8pUT8DYO3JRQaZ9aquxJ-MV489farjl-F1i=s680-w680-h510-rw',
    'https://lh3.googleusercontent.com/gps-cs-s/AHVAweoHegQUhiVkK5da7htaXB3eK66OuVpvowU786oDwUGuRjCp0feVrjoDPaCs65CfmnZRl0CWZqSIjkbN4-t0KvOpvw7SqfxzzYNp3x6TJcNvLiQyOoNKIH3SOjyBdUpM18NO-qo=s680-w680-h510-rw',
    'https://lh3.googleusercontent.com/gps-cs-s/AHVAweoUv4HZpmzxcD1pijH4Ie_09dYtXeUwut0X6A5laIiav7Y-hC8vYZpeggOi-FUW3ns2rrxhPzuCy0K39yqtdNy8i4db2xywZtnSzBYIadCFYHJxY2LH6VDHW7ob-F0r095Lqo7-Sg=s680-w680-h510-rw',
    'https://lh3.googleusercontent.com/gps-cs-s/AHVAwep5xkKZsFofdsUZFLzQdQTnpH9sUVBKjaOs8Ub2y_GCTH-YT77s_PYM4Ma_n2-EbEeLvTZYbiQJasvM9lrj0D2_gsWwQlSEfTkTHSVOSP1f4-tyBOMCDgFL2MuPS_0o_EKIfVEr=s680-w680-h510-rw',
    'https://lh3.googleusercontent.com/gps-cs-s/AHVAweos951RDJ8CnwalDAg8rzw312wFsuLQuVAx2yajwl9rkKS_U1C-KcPXZY5sFDZxq6106eDHPXerdqlXybnmQfWQt-JbnEvULawM58OjyS1ShMvMLXutKn4nKb1faj8yJUn0wyJvNQ=s680-w680-h510-rw',
    'https://lh3.googleusercontent.com/gps-cs-s/AHVAwerULH0SFrUQlIkGu71bw1KldTeC1pougCmBIwHpSM3BmD0-FTi8Xbf5WjJ2-0CjAuEZ3juk2MR4vu--PQJ5nTnv2IxEm6S80GM362JofPEEd8692TGxkR2WMmCw-S84gUqsSzJf=s680-w680-h510-rw',
    'https://lh3.googleusercontent.com/gps-cs-s/AHVAwerLn6hQHPscMgVUoyOW4Qu3hdRYZWDSTG_xjUWC-zxim4H_6JGZlT2rRqJED9NoSdW-Bh6pxFgAqi8rufCjsUwLUPDl3pMJjwoBHLrXvGhkPhDU3sNLt57P3pmOeqp1c9GuxGWC=s680-w680-h510-rw',
    'https://lh3.googleusercontent.com/gps-cs-s/AHVAwepbntmo8i5TBrK1-rN-YizRnXHJXUJwSobcMcXqSXePvCYXyGnHBGbAbCSQP9WA6acwPIkWnAaTzLsmLLUAhNlcivhxoC_idYhD0_NxZY-0ZBBiNUilJVFZXLuryHIY25B14geHDQ=s680-w680-h510-rw'
  ];

  const reviews = [
    { id: 1, name: "Motoclub Linares", rating: 5, date: "Hace un año", text: "Muy buena cocina y excelente trato personal." },
    { id: 2, name: "ARS", rating: 5, date: "Hace 4 años", text: "Muy buen sitio en el corazón de Berja. Se respira familiaridad y buen rollo. Buenos precios, comida casera y tapas de buen tamaño. Repetiré sin duda. El servicio es rápido tanto fuera como dentro." },
    { id: 3, name: "Alejandro Navarro", rating: 5, date: "Hace 8 años", text: "Sitio estupendo, con buenas tapas y buen ambiente. Sitio barato para pasar un rato muy agradable. Muy recomendable!" },
    { id: 4, name: "Alba Jimenez", rating: 5, date: "Hace 6 años", text: "Bar de Berja con muy buenas tapas y tinto con limón!! Recomiendo!!" },
    { id: 5, name: "Ayelen Giambroni", rating: 5, date: "Hace 2 años", text: "Hemos comido muy bien, el servicio ha sido rápido y bueno, volveremos a tapear otra vez seguro. 7 tapas y 4 bebidas nos salió a 20€ dos personas." },
    { id: 6, name: "Eva Tarin", rating: 5, date: "Hace 6 años", text: "Me encanta la decoración. Además hoy llueve y he podido entrar con perrita 🐶" },
    { id: 7, name: "Rodrigo y Loreto", rating: 5, date: "Hace 4 años", text: "Ruta gastronómica. Tapa al fino romero. Buena presentación. Muy rica." }
  ];

  const menuItems = {
    "Entrantes": [
      { name: "Tomate Raf Con Ventresca O Anchoas", price: "13,00 €" },
      { name: "Ensalada Caprese", price: "14,00 €" },
      { name: "Ensalada Atípico", price: "14,00 €" },
      { name: "Anchoas De Santoña", price: "Consultar" },
      { name: "Anchoas De Mantequilla 14-16 uds.", price: "18,00 €" },
      { name: "Tabla De Quesos", price: "14,00 €" },
      { name: "Jamón Ibérico Pata Negra", price: "22,00 €" },
      { name: "Jamón Cebo De Campo", price: "18,00 €" },
      { name: "Carpaccio Carabinero", price: "24,00 €" },
      { name: "Croquetas De Jamón 6 uds.", price: "12,00 €" },
      { name: "Croquetas De Carabinero 6 uds.", price: "14,00 €" },
      { name: "Huevos Revueltos Con Jamón Y Aceite De Trufa", price: "16,00 €" },
      { name: "Huevos Revueltos Con Gulas Y Trufa", price: "18,00 €" },
      { name: "Gambas Pil Pil", price: "18,00 €" }
    ],
    "Paten": [
      { name: "Flor De Alcachofa Con Foie", price: "6,00 €" },
      { name: "Tosta Jamón Ibérico", price: "3,50 €" },
      { name: "Scamorza", price: "3,50 €" },
      { name: "Fajita Pollo Crujiente", price: "3,50 €" },
      { name: "Canelones", price: "3,50 €" },
      { name: "Mini Cachopo", price: "4,50 €" },
      { name: "Brioche De Jibia Frita", price: "6,00 €" },
      { name: "Brioche De Pull Pork", price: "4,50 €" },
      { name: "Bao De Calamar Con Ali Oli Negro", price: "3,50 €" },
      { name: "Gyozas", price: "2,50 €" },
      { name: "Tosta De Secreto Y Ajoblanco", price: "3,50 €" }
    ],
    "Pequeña Italia": [
      { name: "Fiocchi De Pera", price: "15,00 €" },
      { name: "Panciotti De Pera", price: "15,00 €" },
      { name: "Tortellini Cinghiale", price: "15,00 €" },
      { name: "Risotto De Presa", price: "16,00 €" },
      { name: "Risotto De Langostino", price: "16,00 €" }
    ],
    "Nuestras Carnes": [
      { name: "Presa 100% Ibérica", price: "24,00 €" },
      { name: "Lagarto Ibérico", price: "20,00 €" },
      { name: "T-Bone", price: "Consultar" },
      { name: "Lomo Bajo Wagyu", price: "Consultar" }
    ],
    "Nuestros Pescados": [
      { name: "Pulpo A La Brasa", price: "22,00 €" },
      { name: "Calamar Nacional Brasa O Frito", price: "19,00 €" },
      { name: "Calamar En Aceite", price: "24,00 €" },
      { name: "Bacalao Gratinado", price: "20,00 €" },
      { name: "Almejas Del Carril", price: "20,00 €" },
      { name: "Almejas A La Marinera", price: "22,00 €" },
      { name: "Rape A La Marinera", price: "22,00 €" }
    ],
    "Postres": [
      { name: "Tarta De Queso", price: "6,00 €" },
      { name: "Torrija Con Helado", price: "6,00 €" },
      { name: "Milhojas", price: "5,00 €" },
      { name: "Brownie Chocolate", price: "6,00 €" }
    ],
    "Menú Infantil": [
      { name: "Fingers De Pollo Con Patatas", price: "8,00 €" },
      { name: "Hamburguesa Con Patatas", price: "8,00 €" }
    ],
  };

  useEffect(() => {
    document.title = "Atípico Food & Drinks | Restaurante en Berja, Almería";
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveReview(p => (p + 1) % reviews.length);
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const check = () => {
      const now = new Date();
      const day = now.getDay();
      const t = now.getHours() * 60 + now.getMinutes();
      const hrs = { 0: [780, 1200], 1: null, 2: [780, 1440], 3: [780, 1440], 4: [780, 1440], 5: [780, 1620], 6: [780, 1620] };
      if (!hrs[day]) { setIsOpen(false); return; }
      const [o, c] = hrs[day];
      setIsOpen(c > 1440 ? (t >= o || t < c - 1440) : (t >= o && t < c));
    };
    check();
    const iv = setInterval(check, 60000);
    return () => clearInterval(iv);
  }, []);

  const scrollTo = (ref) => {
    ref?.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setIsMenuOpen(false);
  };

  const filteredMenu = () => {
    if (!searchQuery.trim()) return menuItems;
    const q = searchQuery.toLowerCase();
    const out = {};
    Object.entries(menuItems).forEach(([cat, items]) => {
      const m = items.filter(i => i.name.toLowerCase().includes(q));
      if (m.length) out[cat] = m;
    });
    return out;
  };

  const Stars = ({ n = 5 }) => (
    <span style={{ display: 'inline-flex', gap: 3 }}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} style={{ width: 13, height: 13, color: GOLD, fill: i < n ? GOLD : 'none' }} />
      ))}
    </span>
  );

  const navLinks = [
    { label: 'Inicio', ref: heroRef },
    { label: 'Nosotros', ref: aboutRef },
    { label: 'Reseñas', ref: reviewsRef },
    { label: 'Horarios', ref: hoursRef },
    { label: 'Contacto', ref: contactRef },
  ];

  const whatsappUrl = "https://wa.link/2pvamg";
  const instagramUrl = "https://www.instagram.com/atipicofooddrinks/?hl=es";
  const mapUrl = "https://www.google.com/maps/dir//Av.+Manuel+Salmerón,+132,+04760+Berja,+Almería";

  const px = isMobile ? '20px' : '40px';
  const sectionPy = isMobile ? '64px' : '112px';

  return (
    <div style={{ background: DARK, color: CREAM, fontFamily: "'Cormorant Garamond', Georgia, serif", minHeight: '100vh', overflowX: 'hidden', maxWidth: '100vw' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400;1,700&family=Jost:wght@200;300;400;500;600&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html, body { overflow-x: hidden; max-width: 100vw; -webkit-text-size-adjust: 100%; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: #0A0A0A; }
        ::-webkit-scrollbar-thumb { background: ${GOLD}; }
        .serif { font-family: 'Cormorant Garamond', Georgia, serif; }
        .sans  { font-family: 'Jost', sans-serif; }
        .gold-text {
          background: linear-gradient(135deg, ${GOLD} 0%, ${GOLD_LIGHT} 50%, ${GOLD} 100%);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
        }
        .nav-btn {
          font-family: 'Jost', sans-serif; font-weight: 300; font-size: 12px;
          letter-spacing: 0.15em; text-transform: uppercase;
          color: rgba(245,239,224,0.65); background: none; border: none; cursor: pointer;
          padding: 4px 0; position: relative; transition: color 0.25s;
        }
        .nav-btn::after { content: ''; position: absolute; bottom: -2px; left: 0; width: 0; height: 1px; background: ${GOLD}; transition: width 0.3s; }
        .nav-btn:hover { color: ${GOLD}; }
        .nav-btn:hover::after { width: 100%; }
        .btn-gold {
          display: inline-flex; align-items: center; justify-content: center; gap: 9px;
          background: ${GOLD}; color: #0A0A0A;
          font-family: 'Jost', sans-serif; font-weight: 500; font-size: 11px;
          letter-spacing: 0.2em; text-transform: uppercase;
          padding: 15px 32px; border: none; cursor: pointer;
          text-decoration: none; transition: all 0.25s; white-space: nowrap;
        }
        .btn-gold:active { transform: scale(0.97); }
        .btn-outline {
          display: inline-flex; align-items: center; justify-content: center; gap: 9px;
          background: transparent; color: ${GOLD};
          font-family: 'Jost', sans-serif; font-weight: 400; font-size: 11px;
          letter-spacing: 0.2em; text-transform: uppercase;
          padding: 14px 32px; border: 1px solid ${GOLD}55; cursor: pointer;
          text-decoration: none; transition: all 0.25s; white-space: nowrap;
        }
        .btn-outline:active { transform: scale(0.97); }
        .tag {
          font-family: 'Jost', sans-serif; font-weight: 300; font-size: 10px;
          letter-spacing: 0.35em; text-transform: uppercase; color: ${GOLD};
          display: flex; align-items: center; gap: 10px;
        }
        .tag::before { content: ''; width: 24px; height: 1px; background: ${GOLD}; flex-shrink: 0; }
        .card { background: ${DARK2}; border: 1px solid rgba(201,169,110,0.12); }
        .stat-block + .stat-block { border-left: 1px solid rgba(201,169,110,0.12); }
        @keyframes blink { 0%,100% { opacity:1 } 50% { opacity:0.35 } }
      `}</style>

      {/* ── NAV ──────────────────────────────────────── */}
      <motion.nav
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
          height: 64, padding: `0 ${px}`,
          background: scrolled ? 'rgba(10,10,10,0.96)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(201,169,110,0.13)' : '1px solid transparent',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          transition: 'background 0.4s, border-color 0.4s',
        }}
        initial={{ y: -64, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7 }}
      >
        <button onClick={() => scrollTo(heroRef)} style={{ background: 'none', border: 'none', cursor: 'pointer', flexShrink: 0 }}>
          <span className="gold-text serif" style={{ fontSize: 26, fontWeight: 400, fontStyle: 'italic', letterSpacing: '0.04em' }}>Atípico</span>
        </button>

        {!isMobile && (
          <div style={{ display: 'flex', gap: 36, alignItems: 'center' }}>
            {navLinks.map(l => (
              <button key={l.label} className="nav-btn" onClick={() => scrollTo(l.ref)}>{l.label}</button>
            ))}
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {!isMobile && (
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-gold" style={{ padding: '9px 20px', fontSize: 10 }}>
              <Phone style={{ width: 12, height: 12 }} /> Reservar
            </a>
          )}
          {isMobile && (
            <button onClick={() => setIsMenuOpen(v => !v)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: CREAM, display: 'flex', padding: 4, touchAction: 'manipulation' }}>
              {isMenuOpen ? <X style={{ width: 22, height: 22 }} /> : <Menu style={{ width: 22, height: 22 }} />}
            </button>
          )}
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {isMobile && isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            style={{
              position: 'fixed', top: 64, left: 0, right: 0, zIndex: 99,
              background: 'rgba(10,10,10,0.98)', backdropFilter: 'blur(20px)',
              borderBottom: '1px solid rgba(201,169,110,0.13)',
              padding: '16px 20px 24px',
            }}
          >
            {navLinks.map(l => (
              <button key={l.label} onClick={() => scrollTo(l.ref)} style={{
                display: 'block', width: '100%', textAlign: 'left', background: 'none', border: 'none',
                cursor: 'pointer', padding: '13px 0',
                fontFamily: "'Jost', sans-serif", fontSize: 13, letterSpacing: '0.12em', textTransform: 'uppercase',
                color: 'rgba(245,239,224,0.8)', borderBottom: '1px solid rgba(201,169,110,0.07)',
              }}>
                {l.label}
              </button>
            ))}
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-gold" style={{ marginTop: 20, width: '100%' }}>
              <Phone style={{ width: 13, height: 13 }} /> Reservar Mesa
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── HERO ─────────────────────────────────────── */}
      <section ref={heroRef} style={{ height: '100svh', minHeight: 560, position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <motion.div style={{ position: 'absolute', inset: 0, y: heroParallax }}>
          <img
            src="https://lh3.googleusercontent.com/p/AF1QipOPwGIogMOjeV7NMRdEhlSgng0qYb-hsnoU7IHl=s680-w680-h510-rw"
            alt="Atípico"
            style={{ width: '100%', height: '115%', objectFit: 'cover', filter: 'brightness(0.42) saturate(0.75)' }}
          />
        </motion.div>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,10,10,1) 0%, rgba(10,10,10,0.25) 55%, rgba(10,10,10,0.05) 100%)' }} />

        {/* Status pill */}
        <motion.div
          style={{ position: 'absolute', top: isMobile ? 76 : 88, right: px, zIndex: 10 }}
          initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1 }}
        >
          <div style={{
            display: 'flex', alignItems: 'center', gap: 7,
            padding: '7px 13px',
            background: isOpen ? 'rgba(34,197,94,0.1)' : 'rgba(245,158,11,0.1)',
            border: `1px solid ${isOpen ? 'rgba(34,197,94,0.28)' : 'rgba(245,158,11,0.28)'}`,
            fontFamily: "'Jost', sans-serif", fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase',
            color: isOpen ? '#4ade80' : '#fbbf24',
          }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: isOpen ? '#4ade80' : '#fbbf24', animation: 'blink 2s infinite', flexShrink: 0 }} />
            {isOpen ? 'Abierto' : 'Cerrado'}
          </div>
        </motion.div>

        <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', padding: `0 ${px}`, width: '100%', maxWidth: 760 }}>
          <motion.div className="tag" style={{ justifyContent: 'center', marginBottom: 24 }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            Berja, Almería
          </motion.div>
          <motion.h1 className="serif gold-text"
            style={{ fontSize: isMobile ? 74 : 120, fontWeight: 300, lineHeight: 0.88, fontStyle: 'italic', letterSpacing: '-0.02em', marginBottom: 14 }}
            initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.75 }}>
            Atípico
          </motion.h1>
          <motion.p className="sans"
            style={{ fontSize: isMobile ? 11 : 13, letterSpacing: '0.45em', textTransform: 'uppercase', color: 'rgba(245,239,224,0.45)', marginBottom: isMobile ? 36 : 48, fontWeight: 200 }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.65 }}>
            Food &amp; Drinks
          </motion.p>
          <motion.div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85 }}>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-gold">
              <Phone style={{ width: 14, height: 14 }} /> Reservar Mesa
            </a>
            <button onClick={() => setIsMenuModalOpen(true)} className="btn-outline">
              <Utensils style={{ width: 14, height: 14 }} /> Ver Menú
            </button>
          </motion.div>
        </div>

        {!isMobile && (
          <motion.div style={{ position: 'absolute', bottom: 36, left: '50%', transform: 'translateX(-50%)', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}
            animate={{ y: [0, 8, 0] }} transition={{ duration: 2.5, repeat: Infinity }}>
            <span className="sans" style={{ fontSize: 9, letterSpacing: '0.3em', textTransform: 'uppercase', color: `${GOLD}55` }}>Scroll</span>
            <div style={{ width: 1, height: 44, background: `linear-gradient(to bottom, ${GOLD}55, transparent)` }} />
          </motion.div>
        )}
      </section>

      {/* ── STATS BAR ────────────────────────────────── */}
      <motion.div
        style={{ background: DARK2, borderTop: '1px solid rgba(201,169,110,0.12)', borderBottom: '1px solid rgba(201,169,110,0.12)', padding: isMobile ? '22px 20px' : '28px 40px' }}
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      >
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', textAlign: 'center' }}>
          {[
            { num: '4.5', label: 'Google' },
            { num: '150+', label: 'Reseñas' },
            { num: '€€', label: 'Precio' },
            { num: '2017', label: 'Desde' },
          ].map((s, i) => (
            <div key={i} className="stat-block" style={{ padding: isMobile ? '6px 2px' : '8px 16px' }}>
              <div className="gold-text serif" style={{ fontSize: isMobile ? 24 : 36, fontWeight: 300, lineHeight: 1 }}>{s.num}</div>
              <div className="sans" style={{ fontSize: isMobile ? 9 : 11, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(245,239,224,0.38)', marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* ── ABOUT ────────────────────────────────────── */}
      <section ref={aboutRef} style={{ padding: `${sectionPy} ${px}`, background: DARK }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: isMobile ? 52 : 80, alignItems: 'center' }}>

            <motion.div initial={{ opacity: 0, y: isMobile ? 24 : 0, x: isMobile ? 0 : -32 }} whileInView={{ opacity: 1, y: 0, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.75 }}>
              <div className="tag" style={{ marginBottom: 20 }}>Nuestra Historia</div>
              <h2 className="serif" style={{ fontSize: isMobile ? 36 : 54, fontWeight: 300, lineHeight: 1.08, fontStyle: 'italic', marginBottom: 24 }}>
                Más que un restaurante,<br />
                <span className="gold-text">una experiencia</span>
              </h2>
              <p className="sans" style={{ fontSize: 15, lineHeight: 1.85, color: 'rgba(245,239,224,0.58)', fontWeight: 300, marginBottom: 18 }}>
                Atípico nació en el corazón de Berja con la visión de crear un espacio donde la tradición mediterránea se encuentra con la innovación culinaria. Un lugar donde cada plato cuenta una historia.
              </p>
              <p className="sans" style={{ fontSize: 15, lineHeight: 1.85, color: 'rgba(245,239,224,0.58)', fontWeight: 300, marginBottom: 36 }}>
                Ingredientes frescos, recetas de autor y un equipo apasionado hacen de cada visita un momento inolvidable.
              </p>
              <div style={{ display: 'flex', gap: isMobile ? 32 : 44 }}>
                {[{ icon: ChefHat, label: 'Cocina de Autor' }, { icon: Leaf, label: 'Producto Local' }, { icon: Wine, label: 'Cócteles' }].map(({ icon: Icon, label }, i) => (
                  <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                    <Icon style={{ width: 20, height: 20, color: GOLD }} />
                    <span className="sans" style={{ fontSize: 9, letterSpacing: '0.13em', textTransform: 'uppercase', color: 'rgba(245,239,224,0.45)', textAlign: 'center' }}>{label}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div style={{ position: 'relative' }} initial={{ opacity: 0, y: isMobile ? 24 : 0, x: isMobile ? 0 : 32 }} whileInView={{ opacity: 1, y: 0, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.75 }}>
              <div style={{ position: 'relative', overflow: 'hidden' }}>
                <img
                  src="https://lh3.googleusercontent.com/p/AF1QipMn5F3Z7O8sKJW6pSvc7JlT7dZSUM6Smo_8Bw-i=s680-w680-h510-rw"
                  alt="Interior Atípico"
                  style={{ width: '100%', height: isMobile ? 260 : 460, objectFit: 'cover', display: 'block' }}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,10,10,0.55) 0%, transparent 55%)' }} />
              </div>
              {!isMobile && (
                <div style={{ position: 'absolute', top: -14, right: -14, width: '100%', height: '100%', border: `1px solid ${GOLD}18`, zIndex: -1, pointerEvents: 'none' }} />
              )}
              {/* Quote chip */}
              <motion.div
                style={{
                  position: 'absolute',
                  bottom: isMobile ? -36 : -28,
                  left: isMobile ? 12 : -28,
                  background: DARK2, border: '1px solid rgba(201,169,110,0.2)',
                  padding: isMobile ? '14px 16px' : '20px 24px',
                  maxWidth: isMobile ? 'calc(100% - 24px)' : 230,
                }}
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }}
              >
                <Quote style={{ width: 14, height: 14, color: GOLD, marginBottom: 8, opacity: 0.6 }} />
                <p className="serif" style={{ fontSize: isMobile ? 14 : 16, fontWeight: 300, lineHeight: 1.45, fontStyle: 'italic', color: CREAM, marginBottom: 9 }}>
                  "Sabor auténtico en el corazón de Berja"
                </p>
                <Stars />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── GALLERY ──────────────────────────────────── */}
      <section style={{ padding: `${sectionPy} 0`, background: DARK2, overflow: 'hidden' }}>
        <div style={{ maxWidth: 1100, margin: `0 auto ${isMobile ? 28 : 48}px`, padding: `0 ${px}` }}>
          <motion.div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div>
              <div className="tag" style={{ marginBottom: 16 }}>Galería</div>
              <h2 className="serif" style={{ fontSize: isMobile ? 34 : 52, fontWeight: 300, fontStyle: 'italic' }}>
                Nuestro <span className="gold-text">espacio</span>
              </h2>
            </div>
            <span className="sans" style={{ fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: `${GOLD}55`, marginBottom: 4 }}>
              {galleryImages.length} fotos
            </span>
          </motion.div>
        </div>

        <motion.div
          style={{ display: 'flex', gap: 10 }}
          animate={{ x: [0, -galleryImages.length * (isMobile ? 222 : 412)] }}
          transition={{ duration: galleryImages.length * (isMobile ? 4 : 6), repeat: Infinity, repeatType: 'loop', ease: 'linear' }}
        >
          {[...galleryImages, ...galleryImages].map((img, i) => (
            <div key={i}
              style={{ width: isMobile ? 210 : 400, height: isMobile ? 155 : 280, flexShrink: 0, overflow: 'hidden', cursor: 'pointer', position: 'relative' }}
              onClick={() => setSelectedImage(img)}>
              <img src={img} alt={`Galería ${i + 1}`}
                style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.82)', transition: 'transform 0.5s, filter 0.5s' }}
                onMouseEnter={e => { e.target.style.transform = 'scale(1.06)'; e.target.style.filter = 'brightness(1)'; }}
                onMouseLeave={e => { e.target.style.transform = 'scale(1)'; e.target.style.filter = 'brightness(0.82)'; }}
              />
            </div>
          ))}
        </motion.div>
      </section>

      {/* ── REVIEWS ──────────────────────────────────── */}
      <section ref={reviewsRef} style={{ padding: `${sectionPy} ${px}`, background: DARK }}>
        <div style={{ maxWidth: 680, margin: '0 auto' }}>
          <motion.div style={{ textAlign: 'center', marginBottom: isMobile ? 36 : 60 }}
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="tag" style={{ justifyContent: 'center', marginBottom: 18 }}>Opiniones</div>
            <h2 className="serif" style={{ fontSize: isMobile ? 34 : 50, fontWeight: 300, fontStyle: 'italic', marginBottom: 28 }}>
              Lo que dicen nuestros <span className="gold-text">clientes</span>
            </h2>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
              <span className="gold-text serif" style={{ fontSize: isMobile ? 48 : 64, fontWeight: 300, lineHeight: 1 }}>4.5</span>
              <div style={{ textAlign: 'left' }}>
                <div style={{ display: 'flex', gap: 3, marginBottom: 6 }}><Stars n={5} /></div>
                <span className="sans" style={{ fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(245,239,224,0.38)' }}>+150 reseñas Google</span>
              </div>
            </div>
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div key={activeReview}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.45 }}
              className="card"
              style={{ padding: isMobile ? '24px 20px' : '44px 48px' }}
            >
              <div style={{ display: 'flex', gap: 4, marginBottom: 20 }}><Stars n={reviews[activeReview].rating} /></div>
              <p className="serif" style={{ fontSize: isMobile ? 17 : 21, lineHeight: 1.72, fontWeight: 300, fontStyle: 'italic', color: CREAM, marginBottom: 28 }}>
                "{reviews[activeReview].text}"
              </p>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 20, borderTop: '1px solid rgba(201,169,110,0.1)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'rgba(201,169,110,0.1)', border: `1px solid ${GOLD}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <span className="serif" style={{ fontSize: 17, color: GOLD }}>{reviews[activeReview].name.charAt(0)}</span>
                  </div>
                  <div>
                    <div className="sans" style={{ fontSize: isMobile ? 12 : 13, fontWeight: 500, color: CREAM }}>{reviews[activeReview].name}</div>
                    <div className="sans" style={{ fontSize: 11, color: 'rgba(245,239,224,0.35)', marginTop: 2 }}>{reviews[activeReview].date}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <button
                    onClick={() => setLikedReviews(prev => { const s = new Set(prev); s.has(reviews[activeReview].id) ? s.delete(reviews[activeReview].id) : s.add(reviews[activeReview].id); return s; })}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 8, color: likedReviews.has(reviews[activeReview].id) ? GOLD : 'rgba(245,239,224,0.28)', display: 'flex', touchAction: 'manipulation' }}>
                    <Heart style={{ width: 16, height: 16, fill: likedReviews.has(reviews[activeReview].id) ? GOLD : 'none' }} />
                  </button>
                  <button onClick={() => setActiveReview(p => (p + 1) % reviews.length)}
                    style={{ background: 'none', border: '1px solid rgba(201,169,110,0.2)', cursor: 'pointer', padding: 8, color: GOLD, display: 'flex', touchAction: 'manipulation' }}>
                    <ArrowRight style={{ width: 14, height: 14 }} />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 7, marginTop: 20 }}>
            {reviews.map((_, i) => (
              <button key={i} onClick={() => setActiveReview(i)}
                style={{ width: i === activeReview ? 20 : 6, height: 6, borderRadius: 3, background: i === activeReview ? GOLD : `${GOLD}28`, border: 'none', cursor: 'pointer', transition: 'all 0.3s', padding: 0, touchAction: 'manipulation' }} />
            ))}
          </div>
        </div>
      </section>

      {/* ── HOURS + CONTACT ──────────────────────────── */}
      <div style={{ background: DARK2, borderTop: '1px solid rgba(201,169,110,0.12)', borderBottom: '1px solid rgba(201,169,110,0.12)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr' }}>

          {/* Hours */}
          <div ref={hoursRef} style={{ padding: isMobile ? `52px ${px}` : '80px 60px', borderRight: isMobile ? 'none' : '1px solid rgba(201,169,110,0.12)', borderBottom: isMobile ? '1px solid rgba(201,169,110,0.12)' : 'none' }}>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <div className="tag" style={{ marginBottom: 18 }}>Horarios</div>
              <h2 className="serif" style={{ fontSize: isMobile ? 32 : 40, fontWeight: 300, fontStyle: 'italic', marginBottom: 16 }}>
                Cuándo <span className="gold-text">visitarnos</span>
              </h2>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '7px 13px', background: isOpen ? 'rgba(34,197,94,0.08)' : 'rgba(245,158,11,0.08)', border: `1px solid ${isOpen ? 'rgba(34,197,94,0.22)' : 'rgba(245,158,11,0.22)'}`, marginBottom: 28 }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: isOpen ? '#4ade80' : '#fbbf24', animation: 'blink 2s infinite', flexShrink: 0 }} />
                <span className="sans" style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: isOpen ? '#4ade80' : '#fbbf24' }}>
                  {isOpen ? 'Abierto ahora' : 'Cerrado ahora'}
                </span>
              </div>
              {[
                { day: 'Lunes', hours: 'Cerrado', closed: true },
                { day: 'Martes — Jueves', hours: '13:00 – 24:00' },
                { day: 'Viernes — Sábado', hours: '13:00 – 3:00' },
                { day: 'Domingo', hours: '13:00 – 20:00' },
              ].map((s, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '13px 0', borderBottom: '1px solid rgba(201,169,110,0.07)' }}>
                  <span className="sans" style={{ fontSize: isMobile ? 13 : 14, fontWeight: 300, color: s.closed ? 'rgba(245,239,224,0.28)' : 'rgba(245,239,224,0.68)' }}>{s.day}</span>
                  <span className="sans" style={{ fontSize: isMobile ? 13 : 14, fontWeight: 400, color: s.closed ? 'rgba(245,158,11,0.45)' : GOLD }}>{s.hours}</span>
                </div>
              ))}
              <p className="sans" style={{ fontSize: 11, color: 'rgba(245,239,224,0.26)', marginTop: 14, fontStyle: 'italic' }}>* Horario sujeto a cambios en festivos</p>
            </motion.div>
          </div>

          {/* Contact */}
          <div ref={contactRef} style={{ padding: isMobile ? `52px ${px}` : '80px 60px' }}>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <div className="tag" style={{ marginBottom: 18 }}>Contacto</div>
              <h2 className="serif" style={{ fontSize: isMobile ? 32 : 40, fontWeight: 300, fontStyle: 'italic', marginBottom: 36 }}>
                Encuéntranos en <span className="gold-text">Berja</span>
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 26, marginBottom: 32 }}>
                {[
                  { icon: MapPin, title: 'Dirección', info: 'Av. Manuel Salmerón, 132\n04760 Berja, Almería', href: mapUrl },
                  { icon: Phone, title: 'Reservas', info: '+34 678 29 98 20', href: whatsappUrl },
                  { icon: Instagram, title: 'Instagram', info: '@atipicofooddrinks', href: instagramUrl },
                ].map(({ icon: Icon, title, info, href }, i) => (
                  <a key={i} href={href} target="_blank" rel="noopener noreferrer"
                    style={{ display: 'flex', gap: 16, alignItems: 'flex-start', textDecoration: 'none', color: 'inherit' }}>
                    <div style={{ width: 36, height: 36, border: '1px solid rgba(201,169,110,0.22)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon style={{ width: 14, height: 14, color: GOLD }} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div className="sans" style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: GOLD, marginBottom: 4 }}>{title}</div>
                      <div className="sans" style={{ fontSize: isMobile ? 13 : 14, fontWeight: 300, color: 'rgba(245,239,224,0.65)', lineHeight: 1.6, whiteSpace: 'pre-line', wordBreak: 'break-word' }}>{info}</div>
                    </div>
                    <ArrowUpRight style={{ width: 13, height: 13, color: `${GOLD}40`, flexShrink: 0, marginTop: 2 }} />
                  </a>
                ))}
              </div>
              <a href={mapUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'block', overflow: 'hidden', position: 'relative' }}>
                <img
                  src="https://www.google.com/maps/vt/data=XUSv5_4CbGQh8U-jVBL5X8pyuVYi2rzNR9L4MolWaYP4_oy2Sqpw7nKCibkFbTml6J7GqNNa66T-wEzVXX-JtGsxDxKKfN_89KBPr7OGnS0ykGFT5ZBCKX96ppAYVlATxCQ2YVON-CEhrHbv4QghwaZdFvaYBlLVn7B03AWfagBAAk5aeNHNCS10f7OLHvMhO0Iry9VxHhdZMpNaTf_yccw7V_rELPj3upYlsfjBVdR-LbfLpHTz-wT9y3dI&w=227&h=80"
                  alt="Mapa"
                  style={{ width: '100%', height: 140, objectFit: 'cover', filter: 'grayscale(60%) brightness(0.65)', display: 'block' }}
                />
                <div style={{ position: 'absolute', bottom: 10, right: 10, background: DARK, padding: '5px 10px', display: 'flex', alignItems: 'center', gap: 5 }}>
                  <ExternalLink style={{ width: 11, height: 11, color: GOLD }} />
                  <span className="sans" style={{ fontSize: 9, letterSpacing: '0.15em', textTransform: 'uppercase', color: GOLD }}>Ver mapa</span>
                </div>
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ── FOOTER ───────────────────────────────────── */}
      <footer style={{ background: DARK, padding: isMobile ? '36px 20px' : '48px 40px', borderTop: '1px solid rgba(201,169,110,0.1)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: isMobile ? 'center' : 'space-between', flexWrap: 'wrap', gap: 20, flexDirection: isMobile ? 'column' : 'row', textAlign: 'center' }}>
          <div>
            <div className="gold-text serif" style={{ fontSize: 24, fontWeight: 300, fontStyle: 'italic', marginBottom: 5 }}>Atípico</div>
            <div className="sans" style={{ fontSize: 9, color: 'rgba(245,239,224,0.28)', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Food &amp; Drinks · Berja, Almería</div>
          </div>
          <div className="sans" style={{ fontSize: 11, color: 'rgba(245,239,224,0.2)' }}>
            © {new Date().getFullYear()} Atípico Food &amp; Drinks
          </div>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-gold" style={{ padding: '11px 24px', fontSize: 10, width: isMobile ? '100%' : 'auto' }}>
            <Phone style={{ width: 12, height: 12 }} /> Reservar Mesa
          </a>
        </div>
      </footer>

      {/* ── MENU MODAL ───────────────────────────────── */}
      <AnimatePresence>
        {isMenuModalOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ position: 'fixed', inset: 0, background: 'rgba(10,10,10,0.95)', backdropFilter: 'blur(20px)', zIndex: 200, display: 'flex', alignItems: isMobile ? 'flex-end' : 'center', justifyContent: 'center', padding: isMobile ? 0 : 24 }}
            onClick={() => setIsMenuModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: isMobile ? 60 : 28, scale: isMobile ? 1 : 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: isMobile ? 60 : 28, scale: isMobile ? 1 : 0.96 }}
              style={{
                background: DARK2, border: '1px solid rgba(201,169,110,0.14)',
                width: '100%', maxWidth: isMobile ? '100%' : 680,
                maxHeight: isMobile ? '92svh' : '88vh',
                borderRadius: isMobile ? '14px 14px 0 0' : 0,
                overflow: 'hidden', display: 'flex', flexDirection: 'column',
              }}
              onClick={e => e.stopPropagation()}
            >
              {isMobile && <div style={{ width: 32, height: 4, borderRadius: 2, background: 'rgba(201,169,110,0.18)', margin: '12px auto 0' }} />}

              <div style={{ padding: isMobile ? '18px 20px 14px' : '26px 36px 18px', borderBottom: '1px solid rgba(201,169,110,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexShrink: 0 }}>
                <div>
                  <div className="tag" style={{ marginBottom: 9 }}>Carta</div>
                  <h2 className="serif" style={{ fontSize: isMobile ? 26 : 33, fontWeight: 300, fontStyle: 'italic' }}>
                    Nuestro <span className="gold-text">Menú</span>
                  </h2>
                </div>
                <button onClick={() => setIsMenuModalOpen(false)}
                  style={{ background: 'none', border: '1px solid rgba(201,169,110,0.18)', cursor: 'pointer', padding: 9, color: GOLD, display: 'flex', flexShrink: 0, marginTop: 2, touchAction: 'manipulation' }}>
                  <X style={{ width: 14, height: 14 }} />
                </button>
              </div>

              <div style={{ padding: isMobile ? '12px 20px' : '14px 36px', borderBottom: '1px solid rgba(201,169,110,0.07)', flexShrink: 0 }}>
                <div style={{ position: 'relative' }}>
                  <Search style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', width: 13, height: 13, color: `${GOLD}50` }} />
                  <input
                    type="text"
                    placeholder="Buscar plato..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    style={{ width: '100%', padding: '11px 13px 11px 38px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(201,169,110,0.12)', color: CREAM, fontFamily: "'Jost', sans-serif", fontSize: 14, outline: 'none' }}
                  />
                </div>
              </div>

              <div style={{ overflowY: 'auto', padding: isMobile ? '12px 20px 20px' : '18px 36px 24px', flexGrow: 1, WebkitOverflowScrolling: 'touch' }}>
                {Object.entries(filteredMenu()).length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '44px 0', color: 'rgba(245,239,224,0.28)' }}>
                    <Utensils style={{ width: 26, height: 26, margin: '0 auto 12px', opacity: 0.22 }} />
                    <p className="sans" style={{ fontSize: 13 }}>Sin resultados para "{searchQuery}"</p>
                  </div>
                ) : Object.entries(filteredMenu()).map(([cat, items]) => (
                  <div key={cat} style={{ borderBottom: '1px solid rgba(201,169,110,0.07)' }}>
                    <button onClick={() => setExpandedCategory(expandedCategory === cat ? null : cat)}
                      style={{ width: '100%', background: 'none', border: 'none', cursor: 'pointer', padding: '15px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', touchAction: 'manipulation' }}>
                      <span className="serif" style={{ fontSize: 18, fontWeight: 400, fontStyle: 'italic', color: expandedCategory === cat ? GOLD : CREAM, transition: 'color 0.2s', textAlign: 'left' }}>{cat}</span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 9, flexShrink: 0, marginLeft: 10 }}>
                        <span className="sans" style={{ fontSize: 10, color: `${GOLD}50` }}>{items.length}</span>
                        {expandedCategory === cat ? <Minus style={{ width: 13, height: 13, color: GOLD }} /> : <Plus style={{ width: 13, height: 13, color: `${GOLD}50` }} />}
                      </div>
                    </button>
                    <AnimatePresence>
                      {expandedCategory === cat && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: 'hidden' }}>
                          <div style={{ paddingBottom: 10 }}>
                            {items.map((item, i) => (
                              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '10px 8px', gap: 12 }}>
                                <span className="sans" style={{ fontSize: isMobile ? 13 : 14, color: 'rgba(245,239,224,0.7)', fontWeight: 300, lineHeight: 1.4 }}>{item.name}</span>
                                <span className="sans" style={{ fontSize: isMobile ? 13 : 14, color: GOLD, fontWeight: 400, flexShrink: 0 }}>{item.price}</span>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>

              <div style={{ padding: isMobile ? '14px 20px' : '18px 36px', borderTop: '1px solid rgba(201,169,110,0.1)', flexShrink: 0 }}>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-gold" style={{ width: '100%' }}>
                  <Phone style={{ width: 13, height: 13 }} /> Reservar Mesa
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── LIGHTBOX ─────────────────────────────────── */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ position: 'fixed', inset: 0, background: 'rgba(10,10,10,0.97)', backdropFilter: 'blur(20px)', zIndex: 300, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            onClick={() => setSelectedImage(null)}
          >
            <button onClick={() => setSelectedImage(null)}
              style={{ position: 'absolute', top: 16, right: 16, background: 'rgba(10,10,10,0.7)', border: '1px solid rgba(201,169,110,0.2)', cursor: 'pointer', padding: 10, color: GOLD, display: 'flex', zIndex: 10, touchAction: 'manipulation' }}>
              <X style={{ width: 16, height: 16 }} />
            </button>

            <button
              onClick={e => { e.stopPropagation(); setSelectedImage(galleryImages[(galleryImages.indexOf(selectedImage) - 1 + galleryImages.length) % galleryImages.length]); }}
              style={{ position: 'absolute', left: isMobile ? 10 : 24, background: 'rgba(10,10,10,0.7)', border: '1px solid rgba(201,169,110,0.2)', cursor: 'pointer', padding: isMobile ? 10 : 12, color: GOLD, display: 'flex', zIndex: 10, touchAction: 'manipulation' }}>
              <ChevronLeft style={{ width: 18, height: 18 }} />
            </button>

            <motion.img
              key={selectedImage}
              src={selectedImage} alt="Galería"
              initial={{ scale: 0.93, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.93, opacity: 0 }}
              style={{ maxWidth: isMobile ? '84vw' : '78vw', maxHeight: '80vh', objectFit: 'contain', display: 'block' }}
              onClick={e => e.stopPropagation()}
            />

            <button
              onClick={e => { e.stopPropagation(); setSelectedImage(galleryImages[(galleryImages.indexOf(selectedImage) + 1) % galleryImages.length]); }}
              style={{ position: 'absolute', right: isMobile ? 10 : 24, background: 'rgba(10,10,10,0.7)', border: '1px solid rgba(201,169,110,0.2)', cursor: 'pointer', padding: isMobile ? 10 : 12, color: GOLD, display: 'flex', zIndex: 10, touchAction: 'manipulation' }}>
              <ChevronRight style={{ width: 18, height: 18 }} />
            </button>

            <div style={{ position: 'absolute', bottom: 18, left: '50%', transform: 'translateX(-50%)' }}>
              <span className="sans" style={{ fontSize: 11, letterSpacing: '0.2em', color: `${GOLD}65` }}>
                {galleryImages.indexOf(selectedImage) + 1} / {galleryImages.length}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;