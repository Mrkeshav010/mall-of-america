import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const W = { maxWidth: 1280, margin: '0 auto' };

const eventTypes = [
  { category: 'Fashion & Luxury', icon: '◈', events: [{ name: 'Runway Shows', freq: 'Quarterly', audience: '5,000+' },{ name: 'Brand Launch Events', freq: 'Monthly', audience: '2,000–8,000' },{ name: 'Designer Pop-ups', freq: 'Bi-weekly', audience: '1,000+' }] },
  { category: 'Entertainment & Culture', icon: '◉', events: [{ name: 'Live Concerts', freq: 'Weekly', audience: '3,000–15,000' },{ name: 'Film Premieres', freq: 'Seasonal', audience: '2,000+' },{ name: 'Celebrity Meet & Greets', freq: 'Monthly', audience: '10,000+' }] },
  { category: 'Trade & B2B', icon: '◎', events: [{ name: 'Industry Expos', freq: 'Annual', audience: '20,000+' },{ name: 'Franchise Summits', freq: 'Bi-annual', audience: '5,000+' },{ name: 'Innovation Showcases', freq: 'Quarterly', audience: '3,000+' }] },
  { category: 'Family & Community', icon: '◐', events: [{ name: 'Holiday Experiences', freq: 'Seasonal', audience: '50,000+' },{ name: 'School Programs', freq: 'Weekly', audience: '500–2,000' },{ name: 'Community Fundraisers', freq: 'Monthly', audience: '1,000+' }] },
];

const months = [
  { month: 'Jan', intensity: 4 },{ month: 'Feb', intensity: 5 },{ month: 'Mar', intensity: 4 },
  { month: 'Apr', intensity: 5 },{ month: 'May', intensity: 6 },{ month: 'Jun', intensity: 8 },
  { month: 'Jul', intensity: 9 },{ month: 'Aug', intensity: 10 },{ month: 'Sep', intensity: 7 },
  { month: 'Oct', intensity: 8 },{ month: 'Nov', intensity: 10 },{ month: 'Dec', intensity: 10 },
];

export default function Events() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section id="events" ref={sectionRef} style={{ background: 'linear-gradient(to bottom,#0a0a0a,#080808)', padding: '120px clamp(1.25rem,5vw,3rem)', position: 'relative' }}>
      <div style={W}>
        {/* Header */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: '4rem', alignItems: 'end', marginBottom: '5rem' }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <div className="gold-line" style={{ width: 40 }} />
              <span style={{ fontSize: 11, letterSpacing: '0.35em', textTransform: 'uppercase', color: '#C8A96E' }}>Events & Platform</span>
            </div>
            <h2 style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: 'clamp(2.5rem,5vw,4.5rem)', fontWeight: 300, color: '#F5F0E8', lineHeight: 1.05 }}>
              300+ events<br />
              <span style={{ fontStyle: 'italic', background: 'linear-gradient(135deg,#E8CFA0,#C8A96E)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>every year.</span>
            </h2>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, delay: 0.2 }}>
            <p style={{ fontSize: 'clamp(1rem,1.5vw,1.1rem)', lineHeight: 1.8, color: '#777', fontWeight: 300, marginBottom: '1.5rem' }}>
              Mall of America is as much a media platform as it is a retail destination. 300+ annual events generate millions in brand impression.
            </p>
            <div style={{ display: 'flex', gap: '2rem' }}>
              {[{ val: '300+', label: 'Events/Year' },{ val: '40M', label: 'Impressions' },{ val: '12', label: 'Months Active' }].map(s => (
                <div key={s.label} style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: '1.8rem', fontWeight: 300, color: '#C8A96E' }}>{s.val}</div>
                  <div style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#555', marginTop: 4 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Event categories */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: '1rem', marginBottom: '4rem' }}>
          {eventTypes.map((cat, i) => (
            <motion.div key={cat.category} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: 0.2 + i * 0.1 }}
              style={{ background: 'linear-gradient(135deg,rgba(200,169,110,0.06),rgba(200,169,110,0.02))', border: '1px solid rgba(200,169,110,0.15)', borderRadius: 2, padding: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: '1.5rem' }}>
                <span style={{ color: '#C8A96E', fontSize: 16 }}>{cat.icon}</span>
                <h3 style={{ fontSize: 12, fontWeight: 500, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#E8CFA0' }}>{cat.category}</h3>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {cat.events.map(ev => (
                  <div key={ev.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 500, color: '#CCC', marginBottom: 2 }}>{ev.name}</div>
                      <div style={{ fontSize: 11, color: '#555' }}>{ev.freq}</div>
                    </div>
                    <span style={{ fontSize: 11, padding: '4px 10px', background: 'rgba(200,169,110,0.08)', border: '1px solid rgba(200,169,110,0.15)', color: '#C8A96E', flexShrink: 0 }}>{ev.audience}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Monthly heatmap */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.5 }}
          style={{ background: 'linear-gradient(135deg,rgba(200,169,110,0.06),rgba(200,169,110,0.02))', border: '1px solid rgba(200,169,110,0.15)', borderRadius: 2, padding: '2.5rem', marginBottom: '4rem' }}>
          <h3 style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: 'clamp(1.5rem,3vw,2rem)', fontWeight: 300, color: '#E8CFA0', marginBottom: 8 }}>Year-Round Activity Calendar</h3>
          <p style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#555', marginBottom: '2rem' }}>Event intensity across 12 months — no dead seasons</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12,1fr)', gap: 8 }}>
            {months.map((m, i) => (
              <motion.div key={m.month} initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.6 + i * 0.05 }} style={{ textAlign: 'center' }}>
                <div style={{ height: 80, background: '#111', borderRadius: 2, overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
                  <motion.div initial={{ height: 0 }} animate={inView ? { height: `${m.intensity * 8}%` } : {}} transition={{ duration: 1.2, delay: 0.7 + i * 0.05 }}
                    style={{ background: m.intensity >= 9 ? 'linear-gradient(to top,#8B6914,#C8A96E,#E8CFA0)' : m.intensity >= 7 ? 'linear-gradient(to top,#6B5010,#C8A96E)' : 'linear-gradient(to top,#2a2010,#8B6914)', borderRadius: 2 }} />
                </div>
                <span style={{ fontSize: 10, color: '#555', marginTop: 4, display: 'block' }}>{m.month}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 1, delay: 0.8 }} style={{ textAlign: 'center' }}>
          <p style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: 'clamp(1.3rem,3vw,2rem)', fontStyle: 'italic', color: '#E8CFA0', lineHeight: 1.5 }}>
            Your brand doesn't just lease space here.{' '}
            <span style={{ color: '#C8A96E' }}>It takes the stage.</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
