import { useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhyMOA from './components/WhyMOA';
import Retail from './components/Retail';
import Entertainment from './components/Entertainment';
import Events from './components/Events';
import CTA from './components/CTA';

function CustomCursor() {
  const cursorRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const moveCursor = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX + 'px';
        cursorRef.current.style.top = e.clientY + 'px';
      }
    };
    const animateRing = () => {
      ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.12;
      ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.left = ringPos.current.x + 'px';
        ringRef.current.style.top = ringPos.current.y + 'px';
      }
      requestAnimationFrame(animateRing);
    };
    window.addEventListener('mousemove', moveCursor);
    requestAnimationFrame(animateRing);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  return (
    <>
      <div ref={cursorRef} style={{ position:'fixed', pointerEvents:'none', zIndex:9999, width:'8px', height:'8px', background:'#C8A96E', borderRadius:'50%', transform:'translate(-50%,-50%)', transition:'width 0.3s,height 0.3s', top:0, left:0 }} />
      <div ref={ringRef} style={{ position:'fixed', pointerEvents:'none', zIndex:9998, width:'36px', height:'36px', border:'1px solid rgba(200,169,110,0.4)', borderRadius:'50%', transform:'translate(-50%,-50%)', top:0, left:0 }} />
    </>
  );
}

export default function App() {
  return (
    <div style={{ background: '#080808', minHeight: '100vh' }}>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <WhyMOA />
        <Retail />
        <Entertainment />
        <Events />
        <CTA />
      </main>
    </div>
  );
}
