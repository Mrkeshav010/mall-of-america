import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const W = { maxWidth: 1280, margin: '0 auto' };

const attractions = [
  { id: 'nick', tag: 'Theme Park', title: 'Nickelodeon Universe', subtitle: '7 Acres. Entirely Indoors.', desc: "The largest indoor theme park in the United States — 27 rides, roller coasters, and iconic Nickelodeon characters. Climate-controlled year-round.", stats: ['27 Rides','7 Acres','Largest Indoor Park in USA'], color: '#FF6B35', accent: 'rgba(255,107,53,0.08)', border: 'rgba(255,107,53,0.2)', emoji: '🎢', name: 'Nickelodeon Universe' },
  { id: 'sea', tag: 'Marine Life', title: 'SEA LIFE Minnesota', subtitle: 'Aquarium', desc: "Walk-through ocean tunnels, tropical fish, sharks, stingrays, and interactive tide pools. One of Minnesota's top family attractions.", stats: ['10,000+ Sea Creatures','Walk-Through Tunnel','Interactive Zones'], color: '#0EA5E9', accent: 'rgba(14,165,233,0.08)', border: 'rgba(14,165,233,0.2)', emoji: '🦈', name: 'SEA LIFE Minnesota' },
  { id: 'ent', tag: 'Entertainment Hub', title: 'Beyond the Stores', subtitle: 'Golf, Escape Rooms & More', desc: "Mini golf, escape rooms, a comedy club, luxury cinema, celebrity chef restaurants — the entertainment mix keeps dwell time high.", stats: ['Comedy Club','Escape Rooms','Mini Golf + Cinema'], color: '#C8A96E', accent: 'rgba(200,169,110,0.08)', border: 'rgba(200,169,110,0.2)', emoji: '🎭', name: 'Entertainment Complex' },
];

export default function Entertainment() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section id="entertainment" ref={sectionRef} style={{ background: 'linear-gradient(to bottom,#080808,#0a0a0a)', padding: '120px clamp(1.25rem,5vw,3rem)', position: 'relative' }}>
      <div style={W}>
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9 }} style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div className="gold-line" />
            <span style={{ fontSize: 11, letterSpacing: '0.35em', textTransform: 'uppercase', color: '#C8A96E' }}>Experience</span>
            <div className="gold-line" />
          </div>
          <h2 style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: 'clamp(2.5rem,6vw,5.5rem)', fontWeight: 300, color: '#F5F0E8', lineHeight: 1.05 }}>
            Where shopping ends,{' '}
            <span style={{ fontStyle: 'italic', display: 'block', background: 'linear-gradient(135deg,#E8CFA0,#C8A96E)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>the experience begins.</span>
          </h2>
          <p style={{ fontSize: 'clamp(1rem,1.5vw,1.125rem)', maxWidth: '42rem', marginLeft: 'auto', marginRight: 'auto', lineHeight: 1.75, color: '#777', fontWeight: 300, marginTop: '1.5rem' }}>
            Mall of America isn't just retail — it's a destination that commands full-day visits.
          </p>
        </motion.div>

        {/* Attractions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '4rem' }}>
          {attractions.map((a, i) => (
            <motion.div key={a.id} initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.9, delay: i * 0.15 }}
              style={{ background: a.accent, border: `1px solid ${a.border}`, borderRadius: 2, overflow: 'hidden', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))' }}>
              <div style={{ padding: '2.5rem', order: i % 2 === 1 ? 2 : 1 }}>
                <span style={{ fontSize: 11, letterSpacing: '0.35em', textTransform: 'uppercase', color: a.color, display: 'block', marginBottom: '1rem' }}>{a.tag}</span>
                <h3 style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: 'clamp(1.8rem,3vw,2.5rem)', color: '#F5F0E8', lineHeight: 1.1, marginBottom: 8 }}>{a.title}</h3>
                <p style={{ fontSize: 14, color: a.color, fontWeight: 300, marginBottom: '1rem' }}>{a.subtitle}</p>
                <p style={{ fontSize: 14, lineHeight: 1.75, color: '#777', marginBottom: '2rem' }}>{a.desc}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {a.stats.map(s => (
                    <span key={s} style={{ fontSize: 11, letterSpacing: '0.05em', padding: '6px 12px', background: `${a.color}18`, border: `1px solid ${a.color}30`, color: a.color }}>{s}</span>
                  ))}
                </div>
              </div>
              <div style={{ position: 'relative', minHeight: 240, background: `linear-gradient(135deg,${a.accent},rgba(8,8,8,0.8))`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, order: i % 2 === 1 ? 1 : 2 }}>
                <div style={{ fontSize: '12rem', color: `${a.color}08`, fontFamily: 'Cormorant Garamond,serif', fontWeight: 300, position: 'absolute', lineHeight: 1 }}>0{i+1}</div>
                <motion.div animate={{ rotate: [0,5,-5,0], scale: [1,1.05,1] }} transition={{ duration: 6+i, repeat: Infinity }} style={{ fontSize: '4rem', filter: `drop-shadow(0 0 30px ${a.color}40)`, zIndex: 1 }}>{a.emoji}</motion.div>
                <span style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: 16, fontStyle: 'italic', color: `${a.color}80`, zIndex: 1 }}>{a.name}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.6 }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '1rem' }}>
          {[
            { val: '3.5 hrs', label: 'Average Visit Duration', sub: 'vs 1.2hr industry average' },
            { val: '#1', label: 'Tourist Destination', sub: 'In Minnesota — above state parks' },
            { val: '85%', label: 'Visitor Return Rate', sub: 'Year-over-year loyalty metric' },
          ].map(item => (
            <div key={item.label} style={{ background: 'linear-gradient(135deg,rgba(200,169,110,0.06),rgba(200,169,110,0.02))', border: '1px solid rgba(200,169,110,0.15)', borderRadius: 2, padding: '1.5rem', textAlign: 'center' }}>
              <div style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 300, color: '#C8A96E', lineHeight: 1 }}>{item.val}</div>
              <div style={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#F5F0E8', margin: '8px 0 4px' }}>{item.label}</div>
              <div style={{ fontSize: 11, color: '#555' }}>{item.sub}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
