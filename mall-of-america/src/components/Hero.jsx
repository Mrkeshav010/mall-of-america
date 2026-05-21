import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Cinematic text reveal animation
const CinematicText = ({ children, delay = 0, className = '', style = {} }) => (
  <div style={{ overflow: 'hidden' }}>
    <motion.div
      initial={{ y: '110%', opacity: 0 }}
      animate={{ y: '0%', opacity: 1 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  </div>
);

export default function Hero() {
  const [phase, setPhase] = useState('loading'); // loading → intro → main
  const [progress, setProgress] = useState(0);
  const videoRef = useRef(null);

  useEffect(() => {
    // Loading progress simulation
    let p = 0;
    const interval = setInterval(() => {
      p += Math.random() * 18 + 4;
      if (p >= 100) {
        p = 100;
        clearInterval(interval);
        setTimeout(() => setPhase('intro'), 300);
        setTimeout(() => setPhase('main'), 2200);
      }
      setProgress(Math.min(p, 100));
    }, 80);
    return () => clearInterval(interval);
  }, []);

  const scrollDown = () => {
    document.querySelector('#why-moa')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" style={{ height: '100vh', position: 'relative', background: '#080808' }}>
      {/* Loading Screen */}
      <AnimatePresence>
        {phase === 'loading' && (
          <motion.div
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center"
            style={{ background: '#080808' }}
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-display text-center mb-16"
            >
              <div
                className="text-4xl md:text-5xl tracking-[0.3em] uppercase mb-3"
                style={{ color: '#E8CFA0', letterSpacing: '0.4em' }}
              >
                Mall
              </div>
              <div className="text-xs tracking-[0.5em] uppercase" style={{ color: '#666' }}>
                of America
              </div>
            </motion.div>

            {/* Progress bar */}
            <div className="w-48 h-px" style={{ background: 'rgba(200,169,110,0.15)' }}>
              <motion.div
                className="h-full"
                style={{
                  background: 'linear-gradient(90deg, #8B6914, #C8A96E)',
                  width: `${progress}%`,
                  transition: 'width 0.1s ease',
                }}
              />
            </div>
            <div className="mt-4 text-xs tracking-[0.2em]" style={{ color: '#444' }}>
              {Math.round(progress)}%
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Intro flash */}
      <AnimatePresence>
        {phase === 'intro' && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.6 }}
            className="fixed inset-0 z-40 flex items-center justify-center"
            style={{ background: '#080808' }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="font-display text-center"
            >
              <div
                className="text-7xl md:text-9xl font-light italic"
                style={{ color: '#C8A96E', letterSpacing: '-0.02em' }}
              >
                America's
              </div>
              <div
                className="text-2xl md:text-3xl tracking-[0.4em] uppercase mt-2"
                style={{ color: '#888', letterSpacing: '0.5em' }}
              >
                Greatest Destination
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Hero */}
      {phase === 'main' && (
        <>
          {/* Video Background */}
          <div className="absolute inset-0 overflow-hidden">
            <video
              ref={videoRef}
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
              style={{ filter: 'brightness(0.55) saturate(0.8)' }}
            >
              {/* Fallback gradient when no video */}
              <source src="" type="video/mp4" />
            </video>

            {/* Cinematic background if no video */}
            <div
              className="absolute inset-0"
              style={{
                background: `
                  radial-gradient(ellipse 80% 60% at 70% 40%, rgba(200,169,110,0.08) 0%, transparent 60%),
                  radial-gradient(ellipse 60% 80% at 20% 70%, rgba(139,105,20,0.05) 0%, transparent 50%),
                  linear-gradient(160deg, #0c0c0c 0%, #080808 40%, #0a0a0a 100%)
                `,
              }}
            />

            {/* Animated light beams */}
            <div className="absolute inset-0 overflow-hidden">
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute"
                  style={{
                    width: '1px',
                    height: '40%',
                    background: `linear-gradient(to bottom, transparent, rgba(200,169,110,${0.03 + i * 0.01}), transparent)`,
                    left: `${25 + i * 25}%`,
                    top: 0,
                  }}
                  animate={{ opacity: [0.3, 1, 0.3], y: ['-5%', '5%', '-5%'] }}
                  transition={{ duration: 8 + i * 2, repeat: Infinity, ease: 'easeInOut' }}
                />
              ))}
            </div>
          </div>

          {/* Overlay */}
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(to bottom, rgba(8,8,8,0.1) 0%, rgba(8,8,8,0.05) 50%, rgba(8,8,8,0.85) 88%, rgba(8,8,8,1) 100%)',
            }}
          />

          {/* Content */}
          <div style={{position:'relative',zIndex:10,height:'100%',display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center',textAlign:'center',padding:'0 clamp(1.25rem,5vw,3rem)'}}>
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="flex items-center gap-4 mb-10"
            >
              <div className="gold-line" />
              <span
                className="text-xs tracking-[0.4em] uppercase"
                style={{ color: '#C8A96E' }}
              >
                Bloomington, Minnesota — Since 1992
              </span>
              <div className="gold-line" />
            </motion.div>

            {/* Main Title */}
            <div className="mb-6">
              <CinematicText
                delay={0.5}
                className="font-display font-light italic"
                style={{
                  fontSize: 'clamp(3rem, 9vw, 9rem)',
                  lineHeight: 0.9,
                  color: '#F5F0E8',
                  letterSpacing: '-0.02em',
                }}
              >
                America's
              </CinematicText>
              <CinematicText
                delay={0.7}
                className="font-display font-semibold uppercase tracking-widest"
                style={{
                  fontSize: 'clamp(2.5rem, 7.5vw, 7.5rem)',
                  lineHeight: 0.95,
                  background: 'linear-gradient(135deg, #E8CFA0 0%, #C8A96E 50%, #8B6914 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  letterSpacing: '0.04em',
                }}
              >
                Landmark
              </CinematicText>
            </div>

            {/* Subline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              style={{fontSize:"clamp(1rem,1.5vw,1.125rem)",fontWeight:300,maxWidth:"36rem",marginLeft:"auto",marginRight:"auto",marginBottom:"3rem"}}
              style={{ color: '#AAAAAA', lineHeight: 1.8, letterSpacing: '0.04em' }}
            >
              40 million visitors. 520+ stores. One extraordinary destination — where retail, 
              entertainment, and culture converge at scale.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 items-center"
            >
              <motion.button
                onClick={() => document.querySelector('#why-moa')?.scrollIntoView({ behavior: 'smooth' })}
                whileHover={{ scale: 1.04, backgroundColor: 'rgba(200,169,110,0.18)' }}
                whileTap={{ scale: 0.97 }}
                className="px-8 py-4 text-xs tracking-[0.2em] uppercase transition-all duration-300"
                style={{
                  background: 'rgba(200,169,110,0.1)',
                  border: '1px solid rgba(200,169,110,0.5)',
                  color: '#C8A96E',
                }}
              >
                Explore the Scale
              </motion.button>
              <motion.button
                onClick={() => document.querySelector('#cta')?.scrollIntoView({ behavior: 'smooth' })}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="px-8 py-4 text-xs tracking-[0.2em] uppercase transition-all duration-300"
                style={{
                  background: 'linear-gradient(135deg, #C8A96E, #8B6914)',
                  color: '#080808',
                  fontWeight: 500,
                }}
              >
                Partner With Us
              </motion.button>
            </motion.div>

            {/* Key stats row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2, duration: 1 }}
              className="absolute bottom-16 left-0 right-0 flex justify-center gap-8 md:gap-16 px-6"
            >
              {[
                { val: '5.6M', label: 'Sq Ft' },
                { val: '40M', label: 'Visitors/Yr' },
                { val: '520+', label: 'Stores' },
                { val: '$3B', label: 'Econ. Impact' },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <div
                    className="font-display text-xl md:text-2xl font-light"
                    style={{ color: '#C8A96E' }}
                  >
                    {s.val}
                  </div>
                  <div className="text-xs tracking-[0.15em] uppercase mt-0.5" style={{ color: '#555' }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Scroll indicator */}
          <motion.button
            onClick={scrollDown}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5 }}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
          >
            <span className="text-xs tracking-[0.2em] uppercase" style={{ color: '#555' }}>
              Scroll
            </span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-px h-8"
              style={{ background: 'linear-gradient(to bottom, #C8A96E, transparent)' }}
            />
          </motion.button>
        </>
      )}
    </section>
  );
}
