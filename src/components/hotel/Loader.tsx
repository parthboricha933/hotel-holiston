'use client';

import { useEffect, useState } from 'react';

export default function Loader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHidden(true);
    }, 1600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`loader-overlay ${hidden ? 'hidden' : ''}`}>
      <h1
        className="text-4xl md:text-5xl text-white font-serif tracking-wide"
        style={{ fontFamily: 'var(--font-cormorant)' }}
      >
        Hotel Holiston
      </h1>
      <p
        className="text-gold-light mt-3 text-sm tracking-[0.3em] uppercase"
        style={{ fontFamily: 'var(--font-jost)' }}
      >
        Dwarka, Gujarat
      </p>
      <div className="loader-bar" />
    </div>
  );
}
