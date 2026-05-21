import { useState, useRef, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const W = { maxWidth: 1280, margin: '0 auto' };

const leasingOptions = [
  { tier: 'Flagship', size: '5,000–20,000 sq ft', desc: 'Anchor-level presence. Premium corridors. Maximum foot traffic exposure.', features: ['Prime Level 1–3 placement','Custom build-out support','Co-marketing opportunities','Dedicated account manager'], icon: '◈' },
  { tier: 'Boutique', size: '500–4,999 sq ft', desc: 'Curated retail space in high-visibility zones. Ideal for brand discovery.', features: ['Flexible lease terms','Merchandising guidance','Digital directory placement','Event participation'], icon: '◉' },
  { tier: 'Pop-up / Kiosk', size: '100–500 sq ft', desc: 'Test, launch, or amplify your brand. Short-term, high-impact.', features: ['Weekly/monthly terms','Turnkey setup','High foot traffic zones','Perfect for product launches'], icon: '◎' },
  { tier: 'Sponsorship', size: 'Event / Venue', desc: 'Brand your presence across 40M annual impressions. Events, signage, activations.', features: ['Event naming rights','Digital screen network','Experiential activations','Media package included'], icon: '◐' },
];

function AIChat() {
  const [messages, setMessages] = useState([{ role: 'assistant', content: "Welcome to Mall of America Leasing. I'm your AI advisor — tell me about your brand and I'll help find the right opportunity here." }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const send = async () => {
    if (!input.trim() || loading) return;
    const msg = input.trim(); setInput('');
    setMessages(p => [...p, { role: 'user', content: msg }]);
    setLoading(true);
    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: 'claude-sonnet-4-20250514', max_tokens: 1000,
          system: `You are an expert leasing advisor for Mall of America in Bloomington, Minnesota. Key facts: 5.6M sq ft, 40M visitors/year, 520+ stores, Nickelodeon Universe theme park, SEA LIFE Aquarium, 300+ events/year, $3B economic impact. Leasing options: Flagship (5,000–20,000 sq ft), Boutique (500–4,999 sq ft), Pop-up/Kiosk (100–500 sq ft), Sponsorship. Contact: medi@liat.ai. Be warm, professional, luxury-appropriate. Keep responses to 2–4 sentences max.`,
          messages: [...messages, { role: 'user', content: msg }] })
      });
      const data = await res.json();
      setMessages(p => [...p, { role: 'assistant', content: data.content?.[0]?.text || 'Please try again.' }]);
    } catch { setMessages(p => [...p, { role: 'assistant', content: 'Connection issue. Please reach out at medi@liat.ai' }]); }
    finally { setLoading(false); }
  };

  return (
    <div style={{ border: '1px solid rgba(200,169,110,0.2)', background: '#0e0e0e', borderRadius: 2, overflow: 'hidden', width: '100%', maxWidth: '680px', margin: '0 auto' }}>
      <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid rgba(200,169,110,0.1)', background: 'rgba(200,169,110,0.04)', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#C8A96E', boxShadow: '0 0 8px rgba(200,169,110,0.6)' }} />
        <span style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C8A96E' }}>AI Leasing Advisor</span>
        <span style={{ marginLeft: 'auto', fontSize: 11, color: '#555' }}>Powered by Claude</span>
      </div>
      <div style={{ padding: '1.5rem', height: 300, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {messages.map((m, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start' }}>
            <div style={{ maxWidth: '80%', fontSize: 14, lineHeight: 1.6, padding: '10px 14px', borderRadius: 2, ...(m.role === 'user' ? { background: 'rgba(200,169,110,0.15)', border: '1px solid rgba(200,169,110,0.25)', color: '#E8CFA0' } : { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: '#AAA' }) }}>
              {m.content}
            </div>
          </motion.div>
        ))}
        {loading && <div style={{ display: 'flex', gap: 4, padding: '10px 14px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', width: 'fit-content', borderRadius: 2 }}>
          {[0,1,2].map(i => <motion.div key={i} style={{ width: 6, height: 6, borderRadius: '50%', background: '#C8A96E' }} animate={{ opacity: [0.3,1,0.3] }} transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }} />)}
        </div>}
        <div ref={endRef} />
      </div>
      {messages.length <= 2 && (
        <div style={{ padding: '0 1.5rem 1rem', display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {['I have a luxury fashion brand','Looking for event sponsorship','Want a pop-up for product launch','Tell me about foot traffic data'].map(s => (
            <button key={s} onClick={() => setInput(s)} style={{ fontSize: 11, padding: '6px 12px', background: 'rgba(200,169,110,0.06)', border: '1px solid rgba(200,169,110,0.15)', color: '#888', cursor: 'pointer' }}>{s}</button>
          ))}
        </div>
      )}
      <div style={{ padding: '1rem 1.5rem', borderTop: '1px solid rgba(200,169,110,0.1)', display: 'flex', gap: 12 }}>
        <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()}
          placeholder="Tell us about your brand..."
          style={{ flex: 1, background: 'transparent', border: '1px solid rgba(200,169,110,0.2)', color: '#F5F0E8', padding: '8px 12px', fontSize: 14, outline: 'none', caretColor: '#C8A96E' }} />
        <motion.button onClick={send} disabled={loading || !input.trim()} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
          style={{ padding: '8px 20px', fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 500, cursor: 'pointer', background: input.trim() ? 'linear-gradient(135deg,#C8A96E,#8B6914)' : 'rgba(200,169,110,0.1)', color: input.trim() ? '#080808' : '#555', border: 'none' }}>
          Send
        </motion.button>
      </div>
    </div>
  );
}

export default function CTA() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });
  const [selected, setSelected] = useState(null);

  return (
    <section id="cta" ref={sectionRef} style={{ background: 'linear-gradient(to bottom,#080808,#050505)', padding: '120px clamp(1.25rem,5vw,3rem) 80px', position: 'relative' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg,transparent,#C8A96E,#8B6914,transparent)' }} />
      <div style={W}>
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9 }} style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div className="gold-line" />
            <span style={{ fontSize: 11, letterSpacing: '0.35em', textTransform: 'uppercase', color: '#C8A96E' }}>Partner With Us</span>
            <div className="gold-line" />
          </div>
          <h2 style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: 'clamp(2.5rem,6vw,5.5rem)', fontWeight: 300, color: '#F5F0E8', lineHeight: 1.05 }}>
            Your brand.{' '}
            <span style={{ fontStyle: 'italic', background: 'linear-gradient(135deg,#E8CFA0,#C8A96E)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>America's stage.</span>
          </h2>
          <p style={{ fontSize: 'clamp(1rem,1.5vw,1.1rem)', maxWidth: '42rem', marginLeft: 'auto', marginRight: 'auto', lineHeight: 1.8, color: '#777', fontWeight: 300, marginTop: '1.5rem' }}>
            Whether you're launching a flagship, testing a concept, or amplifying an activation — Mall of America offers the scale, traffic, and platform your brand deserves.
          </p>
        </motion.div>

        {/* Leasing tiers */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '1rem', marginBottom: '4rem' }}>
          {leasingOptions.map((opt, i) => (
            <motion.div key={opt.tier} initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: i * 0.1 }}
              onClick={() => setSelected(selected === i ? null : i)}
              style={{ background: selected === i ? 'rgba(200,169,110,0.12)' : 'rgba(200,169,110,0.04)', border: `1px solid ${selected === i ? 'rgba(200,169,110,0.5)' : 'rgba(200,169,110,0.12)'}`, borderRadius: 2, padding: '1.5rem', cursor: 'pointer', transition: 'all 0.4s' }}>
              <span style={{ color: '#C8A96E', fontSize: 18 }}>{opt.icon}</span>
              <h3 style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: '1.4rem', fontWeight: 300, color: '#F5F0E8', marginTop: '1rem', marginBottom: 4 }}>{opt.tier}</h3>
              <p style={{ fontSize: 12, color: '#C8A96E', marginBottom: '1rem' }}>{opt.size}</p>
              <p style={{ fontSize: 12, lineHeight: 1.6, color: '#666', marginBottom: '1rem' }}>{opt.desc}</p>
              <AnimatePresence>
                {selected === i && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
                    <div style={{ height: 1, background: 'rgba(200,169,110,0.2)', marginBottom: '1rem' }} />
                    {opt.features.map(f => (
                      <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                        <div style={{ width: 4, height: 4, borderRadius: '50%', background: '#C8A96E', flexShrink: 0 }} />
                        <span style={{ fontSize: 12, color: '#888' }}>{f}</span>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
              <div style={{ fontSize: 11, color: selected === i ? '#C8A96E' : '#444', marginTop: 8 }}>{selected === i ? 'Click to collapse ↑' : 'Click to explore →'}</div>
            </motion.div>
          ))}
        </div>

        {/* AI Chat */}
        <motion.div initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, delay: 0.4 }} style={{ marginBottom: '4rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h3 style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: 'clamp(1.5rem,3vw,2rem)', fontWeight: 300, color: '#E8CFA0', marginBottom: 8 }}>Talk to Our AI Advisor</h3>
            <p style={{ fontSize: 12, letterSpacing: '0.1em', color: '#555' }}>Get instant, personalized leasing recommendations for your brand</p>
          </div>
          <AIChat />
        </motion.div>

        {/* Direct contact */}
        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 1, delay: 0.6 }}
          style={{ textAlign: 'center', padding: '4rem 2rem', border: '1px solid rgba(200,169,110,0.15)', background: 'rgba(200,169,110,0.02)', borderRadius: 2 }}>
          <p style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#555', marginBottom: '1rem' }}>Direct Inquiry</p>
          <p style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: 'clamp(1.5rem,4vw,2.5rem)', fontWeight: 300, color: '#F5F0E8', marginBottom: 8 }}>Ready to begin?</p>
          <p style={{ fontSize: 14, color: '#777', marginBottom: '2rem' }}>Connect with our leasing team for availability, pricing, and a custom proposal.</p>
          <motion.a href="mailto:medi@liat.ai?subject=Mall of America Leasing Inquiry" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 12, padding: '1rem 2.5rem', fontSize: 13, letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 500, background: 'linear-gradient(135deg,#C8A96E,#8B6914)', color: '#080808', textDecoration: 'none' }}>
            Contact Leasing Team <span>→</span>
          </motion.a>
          <div style={{ marginTop: '1.5rem', fontSize: 12, color: '#444' }}>medi@liat.ai · LIAT.AI Innovations</div>
        </motion.div>

        {/* Footer */}
        <div style={{ marginTop: '5rem', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
          <div style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: 14, fontStyle: 'italic', color: '#333' }}>Mall of America · Bloomington, Minnesota</div>
          <div style={{ fontSize: 11, color: '#333' }}>© 2024 Mall of America · LIAT.AI Sales Platform</div>
          <div style={{ fontSize: 11, color: '#333' }}>Triple Five Group</div>
        </div>
      </div>
    </section>
  );
}
