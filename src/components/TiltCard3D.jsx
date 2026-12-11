import React, { useRef, useState } from 'react';

export default function TiltCard3D({
  children,
  className = '',
  maxTilt = 6,
  float = false,
}) {
  const cardRef = useRef(null);
  const [style, setStyle] = useState({
    transform: 'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
    glowX: '50%',
    glowY: '50%',
    active: false,
  });

  function handleMouseMove(e) {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(pointer: coarse)').matches
    ) {
      return;
    }
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateY = ((x - centerX) / centerX) * maxTilt;
    const rotateX = -((y - centerY) / centerY) * maxTilt;

    setStyle({
      transform: `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`,
      glowX: `${((x / rect.width) * 100).toFixed(1)}%`,
      glowY: `${((y / rect.height) * 100).toFixed(1)}%`,
      active: true,
    });
  }

  function handleMouseLeave() {
    setStyle((prev) => ({
      ...prev,
      transform: 'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      active: false,
    }));
  }

  return (
    <div className={float ? 'animate-float-slow' : ''}>
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: style.transform,
          transition: style.active
            ? 'transform 120ms ease-out'
            : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
          transformStyle: 'preserve-3d',
        }}
        className={`relative ${className}`}
      >
        {/* Subtle interactive cursor sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: style.active ? 1 : 0,
            background: `radial-gradient(480px circle at ${style.glowX} ${style.glowY}, rgba(37, 99, 235, 0.12), rgba(139, 92, 246, 0.06) 42%, transparent 72%)`,
          }}
        />
        {children}
      </div>
    </div>
  );
}
