import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { label: 'Scale', href: '#why-moa' },
  { label: 'Retail', href: '#retail' },
  { label: 'Experience', href: '#entertainment' },
  { label: 'Events', href: '#events' },
  { label: 'Partner', href: '#cta' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
    setActive(href);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 3.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled ? 'py-4' : 'py-6'
        }`}
        style={{
          background: scrolled ? 'rgba(8,8,8,0.92)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(200,169,110,0.12)' : 'none',
        }}
      >
        <div className="section-container" style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          {/* Logo */}
          <motion.div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            whileHover={{ scale: 1.02 }}
          >
            <div
              className="w-8 h-8 rounded-sm flex items-center justify-center text-xs font-bold"
              style={{
                background: 'linear-gradient(135deg, #C8A96E, #8B6914)',
                color: '#080808',
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: '14px',
                letterSpacing: '0.05em',
              }}
            >
              M
            </div>
            <div>
              <span
                className="font-display text-sm tracking-[0.2em] uppercase"
                style={{ color: '#E8CFA0' }}
              >
                Mall of America
              </span>
            </div>
          </motion.div>

          {/* Desktop Nav */}
          <div className="desktop-nav" style={{display:"flex",alignItems:"center",gap:"2rem"}}>
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollTo(item.href)}
                className="text-xs tracking-[0.18em] uppercase transition-all duration-300 relative group"
                style={{
                  color: active === item.href ? '#C8A96E' : '#AAAAAA',
                  fontWeight: 400,
                }}
              >
                {item.label}
                <span
                  className="absolute -bottom-1 left-0 h-px w-0 group-hover:w-full transition-all duration-300"
                  style={{ background: '#C8A96E' }}
                />
              </button>
            ))}
            <motion.button
              onClick={() => scrollTo('#cta')}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="text-xs tracking-[0.15em] uppercase px-5 py-2.5 transition-all duration-300"
              style={{
                border: '1px solid rgba(200,169,110,0.5)',
                color: '#C8A96E',
                background: 'rgba(200,169,110,0.06)',
              }}
            >
              Inquire
            </motion.button>
          </div>

          {/* Mobile menu toggle */}
          <button
            className="mobile-menu-btn" style={{display:"flex",flexDirection:"column",gap:"6px",padding:"8px"}}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span
              className="block w-6 h-px transition-all duration-300"
              style={{
                background: '#C8A96E',
                transform: menuOpen ? 'rotate(45deg) translate(4px, 4px)' : 'none',
              }}
            />
            <span
              className="block w-4 h-px transition-all duration-300"
              style={{
                background: '#C8A96E',
                opacity: menuOpen ? 0 : 1,
              }}
            />
            <span
              className="block w-6 h-px transition-all duration-300"
              style={{
                background: '#C8A96E',
                transform: menuOpen ? 'rotate(-45deg) translate(4px, -4px)' : 'none',
              }}
            />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-center items-center gap-8"
            style={{ background: 'rgba(8,8,8,0.97)', backdropFilter: 'blur(30px)' }}
          >
            {navItems.map((item, i) => (
              <motion.button
                key={item.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                onClick={() => scrollTo(item.href)}
                className="font-display text-4xl tracking-wide"
                style={{ color: '#E8CFA0' }}
              >
                {item.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
