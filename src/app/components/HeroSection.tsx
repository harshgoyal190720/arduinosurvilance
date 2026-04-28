'use client';

import React, { useEffect, useRef } from 'react';


interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  opacity: number;
  color: string;
}

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animFrameRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const colors = ['#00f0ff', '#9d00ff', '#00ff88'];
    particlesRef.current = Array.from({ length: 60 }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      radius: Math.random() * 2 + 0.5,
      opacity: Math.random() * 0.6 + 0.2,
      color: colors[i % colors.length],
    }));

    const drawCircuitLines = () => {
      const pts = particlesRef.current;
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x;
          const dy = pts[i].y - pts[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(0, 240, 255, ${0.08 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawCircuitLines();
      particlesRef.current.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color + Math.floor(p.opacity * 255).toString(16).padStart(2, '0');
        ctx.fill();
      });
      animFrameRef.current = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden grid-tech-bg"
    >
      {/* Animated canvas background */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />

      {/* Radial gradient overlay */}
      <div className="absolute inset-0 z-0 bg-gradient-radial from-transparent via-transparent to-background opacity-80" />
      <div className="absolute inset-0 z-0" style={{ background: 'radial-gradient(ellipse at 20% 50%, rgba(157,0,255,0.08) 0%, transparent 60%), radial-gradient(ellipse at 80% 50%, rgba(0,240,255,0.08) 0%, transparent 60%)' }} />

      {/* Scan line */}
      <div
        className="absolute left-0 w-full h-24 z-0 pointer-events-none animate-scan"
        style={{ background: 'linear-gradient(to bottom, transparent, rgba(0,240,255,0.04), transparent)' }}
      />

      {/* Radar pulse rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="absolute rounded-full border border-primary/10 animate-radar"
            style={{
              width: `${i * 200}px`,
              height: `${i * 200}px`,
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              animationDelay: `${i * 0.6}s`,
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text content */}
          <div className="space-y-8">
            <div className="animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/20 bg-primary/5 mb-6">
                <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse-glow" />
                <span className="section-label text-neon-green">System Online · LPU Engineering Project</span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
                <span className="block text-foreground">Arduino Based</span>
                <span className="block neon-text-cyan">Surveillance</span>
                <span className="block text-foreground">Monitoring System</span>
              </h1>
            </div>

            <p
              className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-lg animate-fade-in-up"
              style={{ animationDelay: '0.15s' }}
            >
              Real-time proximity detection and environmental monitoring using HC-SR04 ultrasonic sensor, DHT11, I2C LCD display, and active buzzer — powered by Arduino UNO.
            </p>

            <div
              className="flex flex-wrap gap-4 animate-fade-in-up"
              style={{ animationDelay: '0.25s' }}
            >
              <a href="#about" className="btn-primary relative z-10 inline-flex items-center gap-2 text-sm font-bold">
                <span className="relative z-10">Explore Project</span>
                <svg className="w-4 h-4 relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </a>
              <a
                href="#live-sim"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-border text-foreground text-sm font-semibold hover:border-primary/50 hover:bg-primary/5 transition-all duration-300"
              >
                <span className="w-2 h-2 rounded-full bg-neon-red animate-pulse" />
                Live Simulation
              </a>
            </div>

            {/* Stats row */}
            <div
              className="flex flex-wrap gap-8 pt-4 animate-fade-in-up"
              style={{ animationDelay: '0.35s' }}
            >
              {[
                { value: '20cm', label: 'Detection Threshold' },
                { value: '500ms', label: 'Poll Interval' },
                { value: '4', label: 'Components' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-extrabold neon-text-cyan font-mono">{stat.value}</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Arduino visual */}
          <div className="relative flex items-center justify-center animate-float">
            {/* Glow backdrop */}
            <div className="absolute inset-0 rounded-3xl" style={{ background: 'radial-gradient(ellipse at center, rgba(0,240,255,0.12) 0%, transparent 70%)' }} />

            {/* Arduino board visual */}
            <div className="relative glass-card neon-border-cyan p-6 rounded-3xl w-full max-w-sm">
              {/* Scan overlay */}
              <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
                <div
                  className="w-full h-16 animate-scan"
                  style={{ background: 'linear-gradient(to bottom, transparent, rgba(0,240,255,0.08), transparent)' }}
                />
              </div>

              {/* Corner markers */}
              <div className="absolute top-4 left-4 w-5 h-5 border-t-2 border-l-2 border-primary/60 rounded-tl" />
              <div className="absolute top-4 right-4 w-5 h-5 border-t-2 border-r-2 border-primary/60 rounded-tr" />
              <div className="absolute bottom-4 left-4 w-5 h-5 border-b-2 border-l-2 border-primary/60 rounded-bl" />
              <div className="absolute bottom-4 right-4 w-5 h-5 border-b-2 border-r-2 border-primary/60 rounded-br" />

              {/* Arduino SVG Illustration */}
              <svg viewBox="0 0 300 220" className="w-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* PCB Board */}
                <rect x="20" y="20" width="260" height="180" rx="8" fill="#0d2818" stroke="#00ff88" strokeWidth="1.5" opacity="0.9" />
                {/* USB port */}
                <rect x="20" y="80" width="20" height="30" rx="2" fill="#1a3a2a" stroke="#00f0ff" strokeWidth="1" />
                <rect x="24" y="85" width="12" height="20" rx="1" fill="#00f0ff" opacity="0.3" />
                {/* Power connector */}
                <rect x="20" y="130" width="16" height="20" rx="2" fill="#1a3a2a" stroke="#9d00ff" strokeWidth="1" />
                {/* ATmega chip */}
                <rect x="90" y="70" width="80" height="60" rx="4" fill="#0a1a0a" stroke="#00f0ff" strokeWidth="1.5" />
                <text x="130" y="105" textAnchor="middle" fill="#00f0ff" fontSize="8" fontFamily="monospace" opacity="0.8">ATmega</text>
                <text x="130" y="116" textAnchor="middle" fill="#00f0ff" fontSize="7" fontFamily="monospace" opacity="0.6">328P</text>
                {/* Chip pins */}
                {[0,1,2,3,4,5].map((i) => (
                  <React.Fragment key={i}>
                    <rect x={86} y={76 + i * 9} width="6" height="4" rx="1" fill="#00f0ff" opacity="0.5" />
                    <rect x={168} y={76 + i * 9} width="6" height="4" rx="1" fill="#00f0ff" opacity="0.5" />
                  </React.Fragment>
                ))}
                {/* Digital pins row */}
                {[0,1,2,3,4,5,6,7,8,9,10,11].map((i) => (
                  <rect key={i} x={50 + i * 18} y={24} width="8" height="14" rx="2" fill="#1a2a1a" stroke="#00ff88" strokeWidth="0.8" opacity="0.7" />
                ))}
                {/* Analog pins */}
                {[0,1,2,3,4,5].map((i) => (
                  <rect key={i} x={70 + i * 18} y={182} width="8" height="14" rx="2" fill="#1a1a2a" stroke="#9d00ff" strokeWidth="0.8" opacity="0.7" />
                ))}
                {/* LED indicators */}
                <circle cx="250" cy="40" r="5" fill="#00ff88" opacity="0.9">
                  <animate attributeName="opacity" values="0.9;0.3;0.9" dur="1.5s" repeatCount="indefinite" />
                </circle>
                <circle cx="265" cy="40" r="5" fill="#ff8800" opacity="0.8">
                  <animate attributeName="opacity" values="0.8;0.2;0.8" dur="0.5s" repeatCount="indefinite" />
                </circle>
                <circle cx="238" cy="40" r="5" fill="#00f0ff" opacity="0.7" />
                {/* Crystal oscillator */}
                <rect x="200" y="85" width="20" height="10" rx="2" fill="#1a1a0a" stroke="#ffaa00" strokeWidth="1" />
                <text x="210" y="93" textAnchor="middle" fill="#ffaa00" fontSize="5" fontFamily="monospace">16MHz</text>
                {/* Capacitors */}
                <circle cx="220" cy="120" r="6" fill="#0a0a1a" stroke="#9d00ff" strokeWidth="1" opacity="0.8" />
                <circle cx="235" cy="120" r="6" fill="#0a0a1a" stroke="#9d00ff" strokeWidth="1" opacity="0.8" />
                {/* Voltage regulator */}
                <rect x="200" y="140" width="30" height="18" rx="2" fill="#1a0a0a" stroke="#ff3333" strokeWidth="1" />
                <text x="215" y="152" textAnchor="middle" fill="#ff3333" fontSize="6" fontFamily="monospace">5V REG</text>
                {/* Traces */}
                <path d="M 100 70 L 100 38" stroke="#00f0ff" strokeWidth="0.6" strokeDasharray="3 2" opacity="0.4" />
                <path d="M 160 70 L 160 38" stroke="#00f0ff" strokeWidth="0.6" strokeDasharray="3 2" opacity="0.4" />
                <path d="M 130 130 L 130 182" stroke="#9d00ff" strokeWidth="0.6" strokeDasharray="3 2" opacity="0.4" />
                {/* Arduino text */}
                <text x="55" y="155" fill="#00ff88" fontSize="10" fontFamily="monospace" fontWeight="bold" opacity="0.6">Arduino</text>
                <text x="60" y="167" fill="#00ff88" fontSize="8" fontFamily="monospace" opacity="0.5">UNO R3</text>
              </svg>

              {/* Status badges */}
              <div className="mt-4 flex items-center justify-between px-2">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
                  <span className="text-xs font-mono text-neon-green">SYSTEM_ONLINE</span>
                </div>
                <div className="text-xs font-mono text-muted-foreground">v1.0.0</div>
              </div>
            </div>

            {/* Floating sensor badges */}
            <div className="absolute -top-4 -right-4 glass-card px-3 py-2 rounded-xl border border-primary/20 text-xs font-mono text-primary">
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                HC-SR04 Active
              </div>
            </div>
            <div className="absolute -bottom-4 -left-4 glass-card px-3 py-2 rounded-xl border border-neon-green/20 text-xs font-mono text-neon-green">
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse" />
                DHT11 Reading
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        <span className="text-xs text-muted-foreground uppercase tracking-widest">Scroll</span>
        <div className="w-5 h-8 rounded-full border border-border flex items-start justify-center p-1">
          <div className="w-1 h-2 rounded-full bg-primary animate-bounce" />
        </div>
      </div>
    </section>
  );
}