import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const W = { maxWidth: 1280, margin: '0 auto' };

const luxuryBrands = ['Louis Vuitton','Nordstrom',"Bloomingdale's",'Coach','Kate Spade','Michael Kors','Tory Burch','Hugo Boss','Burberry','Salvatore Ferragamo'];

const categories = [
  { icon: '◈', title: 'Luxury & Designer', stores: '80+', desc: "World's most coveted names under one roof" },
  { icon: '◉', title: 'Fast Fashion', stores: '120+', desc: 'H&M, Zara, Uniqlo and global trend leaders' },
  { icon: '◎', title: 'Beauty & Wellness', stores: '60+', desc: 'Sephora, MAC, spa concepts and beyond' },
  { icon: '◐', title: 'Tech & Lifestyle', stores: '40+', desc: 'Apple, Samsung, cutting-edge tech retail' },
  { icon: '◑', title: 'Kids & Family', stores: '50+', desc: 'LEGO, American Girl, family-first brands' },
  { icon: '◒', title: 'Food & Dining', stores: '56+', desc: 'From celebrity chefs to beloved classics' },
];

export default function Retail() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section id="retail" ref={sectionRef} style={{ background: 'linear-gradient(to bottom,#0f0f0f,#080808)', padding: '120px clamp(1.25rem,5vw,3rem)', position: 'relative' }}>
      <div style={W}>
        {/* Header grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: '4rem', alignItems: 'start', marginBottom: '5rem' }}>
          <motion.div initial={{ opacity: 0, x: -40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.9 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <div className="gold-line" style={{ width: 40 }} />
              <span style={{ fontSize: 11, letterSpacing: '0.35em', textTransform: 'uppercase', color: '#C8A96E' }}>Retail</span>
            </div>
            <h2 style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: 'clamp(2.5rem,5vw,4.5rem)', fontWeight: 300, color: '#F5F0E8', lineHeight: 1.05, marginBottom: '1.5rem' }}>
              520+ stores.{' '}
              <span style={{ fontStyle: 'italic', background: 'linear-gradient(135deg,#E8CFA0,#C8A96E)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Every tier.</span>
            </h2>
            <p style={{ fontSize: 15, lineHeight: 1.8, color: '#777', fontWeight: 300, marginBottom: '2rem' }}>
              From flagship luxury boutiques to fast fashion pioneers — Mall of America hosts the most diverse retail mix in North America.
            </p>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, padding: '12px 20px', border: '1px solid rgba(200,169,110,0.25)', color: '#888', fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase' }}>
              <span style={{ color: '#C8A96E' }}>■</span> Anchor tenants include Nordstrom & Bloomingdale's
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.9, delay: 0.2 }}>
            <div style={{ aspectRatio: '4/3', background: 'linear-gradient(135deg,#141414,#1c1c1c)', border: '1px solid rgba(200,169,110,0.1)', borderRadius: 2, overflow: 'hidden', position: 'relative', padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8 }}>
                {[...Array(16)].map((_, i) => (
                  <motion.div key={i} initial={{ opacity: 0, scale: 0.8 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 0.4 + i * 0.04 }}
                    style={{ aspectRatio: '1', borderRadius: 2, background: i % 5 === 0 ? 'rgba(200,169,110,0.15)' : i % 3 === 0 ? 'rgba(200,169,110,0.06)' : 'rgba(255,255,255,0.03)' }} />
                ))}
              </div>
              <div>
                <div style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: '3rem', fontWeight: 300, color: '#C8A96E', lineHeight: 1 }}>520+</div>
                <div style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#555', marginTop: 4 }}>Retail Destinations</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Brand ticker */}
        <div style={{ overflow: 'hidden', padding: '1.5rem 0', borderTop: '1px solid rgba(200,169,110,0.1)', borderBottom: '1px solid rgba(200,169,110,0.1)', marginBottom: '4rem' }}>
          <motion.div style={{ display: 'flex', gap: '3rem', whiteSpace: 'nowrap' }}
            animate={{ x: [0, '-50%'] }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}>
            {[...luxuryBrands, ...luxuryBrands].map((brand, i) => (
              <span key={i} style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: 18, fontStyle: 'italic', flexShrink: 0, color: i % 3 === 0 ? '#C8A96E' : '#333' }}>{brand}</span>
            ))}
          </motion.div>
        </div>

        {/* Categories */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: '1rem', marginBottom: '4rem' }}>
          {categories.map((cat, i) => (
            <motion.div key={cat.title} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: 0.3 + i * 0.1 }}
              style={{ background: 'linear-gradient(135deg,rgba(200,169,110,0.06),rgba(200,169,110,0.02))', border: '1px solid rgba(200,169,110,0.15)', borderRadius: 2, padding: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <span style={{ color: '#C8A96E', fontSize: 20 }}>{cat.icon}</span>
                <span style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: '1.8rem', fontWeight: 300, color: 'rgba(200,169,110,0.3)' }}>{cat.stores}</span>
              </div>
              <h3 style={{ fontSize: 13, fontWeight: 500, letterSpacing: '0.08em', color: '#E8CFA0', marginBottom: 8 }}>{cat.title}</h3>
              <p style={{ fontSize: 12, lineHeight: 1.6, color: '#666' }}>{cat.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Quote */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.8 }}
          style={{ textAlign: 'center', padding: '3rem', border: '1px solid rgba(200,169,110,0.12)', background: 'rgba(200,169,110,0.02)', borderRadius: 2 }}>
          <p style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: 'clamp(1.1rem,2.5vw,1.6rem)', fontStyle: 'italic', color: '#E8CFA0', marginBottom: '1rem', lineHeight: 1.6 }}>
            "The only place where a brand's full catalog can live beside its competitors — and still win."
          </p>
          <p style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#555' }}>Leasing Team, Mall of America</p>
        </motion.div>
      </div>
    </section>
  );
}
