import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';

function useCounter(target, duration = 2.5, inView) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / (duration * 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [inView, target, duration]);
  return count;
}

const stats = [
  { value: 5.6, suffix: 'M', label: 'Square Feet', sub: 'Larger than 9 Vatican Cities', decimals: 1 },
  { value: 40, suffix: 'M', label: 'Annual Visitors', sub: "More than most US states' populations", decimals: 0 },
  { value: 520, suffix: '+', label: 'Retail Stores', sub: 'Every category, every tier', decimals: 0 },
  { value: 3, suffix: 'B', label: 'Economic Impact', prefix: '$', sub: 'Generated for Minnesota annually', decimals: 0 },
  { value: 300, suffix: '+', label: 'Events Per Year', sub: 'From concerts to global expos', decimals: 0 },
  { value: 56, suffix: '', label: 'Dining Options', sub: 'From fast casual to fine dining', decimals: 0 },
];

const W = { maxWidth: 1280, margin: '0 auto' };

function StatCard({ stat, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const count = useCounter(stat.value, 2.2, inView);
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      style={{ background: 'linear-gradient(135deg,rgba(200,169,110,0.06),rgba(200,169,110,0.02))', border: '1px solid rgba(200,169,110,0.15)', borderRadius: 2, padding: '2rem' }}>
      <div style={{ fontSize: 'clamp(2.2rem,4vw,3.2rem)', lineHeight: 1, background: 'linear-gradient(135deg,#E8CFA0,#C8A96E)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', fontFamily: 'Cormorant Garamond,serif', marginBottom: 8 }}>
        {stat.prefix || ''}{stat.decimals > 0 ? count.toFixed(stat.decimals) : count}{stat.suffix}
      </div>
      <div style={{ fontSize: 13, fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#F5F0E8', marginBottom: 6 }}>{stat.label}</div>
      <div style={{ fontSize: 12, color: '#666', lineHeight: 1.6 }}>{stat.sub}</div>
      <motion.div style={{ height: 1, background: 'linear-gradient(90deg,#C8A96E,transparent)', marginTop: 16 }}
        initial={{ scaleX: 0, originX: 0 }} animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 1, delay: 0.5 + index * 0.1 }} />
    </motion.div>
  );
}

const comparisonData = [
  { label: 'Mall of America', value: 100, display: '5.6M sq ft' },
  { label: 'Pentagon', value: 65, display: '3.7M sq ft' },
  { label: 'Buckingham Palace', value: 12, display: '828K sq ft' },
  { label: 'MetLife Stadium', value: 18, display: '2.1M sq ft' },
];

export default function WhyMOA() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: '-100px' });
  return (
    <section id="why-moa" ref={sectionRef} style={{ background: 'linear-gradient(to bottom,#080808,#0f0f0f)', padding: '120px clamp(1.25rem,5vw,3rem)', position: 'relative' }}>
      <div style={W}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div className="gold-line" />
            <span style={{ fontSize: 11, letterSpacing: '0.35em', textTransform: 'uppercase', color: '#C8A96E' }}>The Scale</span>
            <div className="gold-line" />
          </div>
          <h2 style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: 'clamp(2.5rem,6vw,5.5rem)', fontWeight: 300, color: '#F5F0E8', lineHeight: 1.05 }}>
            Not a mall.{' '}
            <span style={{ fontStyle: 'italic', background: 'linear-gradient(135deg,#E8CFA0,#C8A96E)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>A destination.</span>
          </h2>
          <p style={{ marginTop: '1.5rem', fontSize: 'clamp(1rem,1.5vw,1.125rem)', maxWidth: '42rem', marginLeft: 'auto', marginRight: 'auto', lineHeight: 1.8, color: '#888', fontWeight: 300 }}>
            No other retail property in North America commands the footfall, diversity, and brand equity of Mall of America.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: '1rem', marginBottom: '5rem' }}>
          {stats.map((stat, i) => <StatCard key={stat.label} stat={stat} index={i} />)}
        </div>

        <motion.div initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.6 }}
          style={{ background: 'linear-gradient(135deg,rgba(200,169,110,0.06),rgba(200,169,110,0.02))', border: '1px solid rgba(200,169,110,0.15)', borderRadius: 2, padding: '2.5rem' }}>
          <h3 style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: 'clamp(1.5rem,3vw,2rem)', fontWeight: 300, color: '#E8CFA0', textAlign: 'center', marginBottom: 8 }}>Size in Perspective</h3>
          <p style={{ fontSize: 11, textAlign: 'center', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#555', marginBottom: '2.5rem' }}>Floor area comparison</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {comparisonData.map((item, i) => (
              <div key={item.label}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ fontSize: 14, color: i === 0 ? '#C8A96E' : '#888' }}>{item.label}</span>
                  <span style={{ fontSize: 12, fontFamily: 'monospace', color: i === 0 ? '#C8A96E' : '#555' }}>{item.display}</span>
                </div>
                <div style={{ height: 4, background: '#1a1a1a', borderRadius: 2, overflow: 'hidden' }}>
                  <motion.div initial={{ width: 0 }} animate={inView ? { width: `${item.value}%` } : {}}
                    transition={{ duration: 1.5, delay: 0.8 + i * 0.15 }}
                    style={{ height: '100%', background: i === 0 ? 'linear-gradient(90deg,#8B6914,#C8A96E,#E8CFA0)' : 'linear-gradient(90deg,#333,#444)', borderRadius: 2 }} />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 1, delay: 1 }} style={{ marginTop: '4rem', textAlign: 'center' }}>
          <p style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#444', marginBottom: 12 }}>Strategically Located</p>
          <p style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: 'clamp(1.2rem,2.5vw,1.8rem)', fontStyle: 'italic', color: '#888' }}>
            Heart of Bloomington, Minnesota — 15 minutes from MSP International Airport
          </p>
          <p style={{ fontSize: 14, marginTop: 12, color: '#555' }}>Direct access to 30M+ Midwest consumers within a 400-mile radius</p>
        </motion.div>
      </div>
    </section>
  );
}
