'use client';

import React, { useEffect, useRef, useState } from 'react';

const steps = [
  { id: 1, icon: '⚡', label: 'System Start', desc: 'Initialise Arduino, LCD, DHT11, Buzzer, and HC-SR04 peripherals', color: '#00f0ff', branch: false },
  { id: 2, icon: '📡', label: 'Poll Distance', desc: 'HC-SR04 emits 10µs ultrasonic pulse every 500ms via TRIG pin', color: '#00f0ff', branch: false },
  { id: 3, icon: '🔍', label: 'Distance Check', desc: 'IF 0 < distance < 20cm → Detection Mode triggered', color: '#ff8800', branch: true },
  { id: 4, icon: '🌡️', label: 'Read DHT11', desc: 'DHT11 reads temperature and humidity; NaN → defaults to 0', color: '#00ff88', branch: false },
  { id: 5, icon: '🔔', label: 'Buzzer ON', desc: 'digitalWrite(BUZZER, HIGH) — active buzzer sounds alarm', color: '#ff3333', branch: false },
  { id: 6, icon: '📺', label: 'LCD Alert Display', desc: 'LCD shows: "D: Xcm" / "T: X H: X" — live sensor values', color: '#9d00ff', branch: false },
  { id: 7, icon: '✅', label: 'Standby Mode', desc: 'ELSE: Buzzer OFF · LCD shows "No Object / Monitoring..."', color: '#00ff88', branch: false },
  { id: 8, icon: '🔄', label: 'Repeat Loop', desc: 'delay(500ms) then restart main loop continuously', color: '#00f0ff', branch: false },
];

export default function HowItWorksSection() {
  const [visibleSteps, setVisibleSteps] = useState<number[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            steps.forEach((_, i) => {
              setTimeout(() => {
                setVisibleSteps((prev) => [...prev, i]);
              }, i * 200);
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="how-it-works" className="py-20 px-6 relative overflow-hidden" ref={sectionRef}>
      <div className="absolute inset-0 grid-tech-bg opacity-20" />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 80% 50%, rgba(157,0,255,0.06) 0%, transparent 60%)' }} />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16 reveal">
          <div className="section-label mb-3">How It Works</div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
            Step-by-Step <span className="neon-text-purple">Flowchart</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            The main loop runs every 500ms, continuously polling sensors and switching between detection and standby modes.
          </p>
        </div>

        {/* Flowchart */}
        <div className="flex flex-col items-center gap-0 max-w-2xl mx-auto">
          {steps.map((step, i) => (
            <React.Fragment key={step.id}>
              {/* Step node */}
              <div
                className="w-full transition-all duration-500"
                style={{
                  opacity: visibleSteps.includes(i) ? 1 : 0,
                  transform: visibleSteps.includes(i) ? 'translateY(0)' : 'translateY(20px)',
                }}
              >
                <div
                  className={`relative flex items-start gap-4 p-4 rounded-xl border transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg ${
                    step.branch ? 'border-dashed' : 'border-solid'
                  }`}
                  style={{
                    borderColor: `${step.color}40`,
                    background: `${step.color}08`,
                    boxShadow: visibleSteps.includes(i) ? `0 0 20px ${step.color}10` : 'none',
                  }}
                >
                  {/* Step number */}
                  <div
                    className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-extrabold font-mono border-2"
                    style={{ borderColor: step.color, color: step.color, background: `${step.color}15` }}
                  >
                    {step.id}
                  </div>

                  {/* Icon */}
                  <div className="text-xl flex-shrink-0 mt-0.5">{step.icon}</div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-foreground text-sm">{step.label}</span>
                      {step.branch && (
                        <span className="text-xs px-2 py-0.5 rounded-full border" style={{ borderColor: `${step.color}50`, color: step.color, background: `${step.color}15` }}>
                          DECISION
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{step.desc}</p>
                  </div>

                  {/* Active indicator */}
                  {visibleSteps.includes(i) && (
                    <div className="absolute left-0 top-0 bottom-0 w-0.5 rounded-full" style={{ background: step.color, boxShadow: `0 0 8px ${step.color}` }} />
                  )}
                </div>
              </div>

              {/* Connector arrow */}
              {i < steps.length - 1 && (
                <div
                  className="flex flex-col items-center py-1 transition-opacity duration-300"
                  style={{ opacity: visibleSteps.includes(i) ? 1 : 0 }}
                >
                  <div className="w-0.5 h-5 bg-gradient-to-b from-border to-transparent" />
                  <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                    <path d="M 0 0 L 6 8 L 12 0" fill="none" stroke="#1e2a3a" strokeWidth="1.5" />
                  </svg>
                </div>
              )}

              {/* Branch indicator */}
              {step.branch && visibleSteps.includes(i) && (
                <div className="w-full flex items-center gap-3 px-4 py-2">
                  <div className="flex-1 h-px bg-neon-red/20" />
                  <span className="text-xs font-mono text-neon-red border border-neon-red/30 px-2 py-0.5 rounded">IF dist &lt; 20cm → Steps 4–6</span>
                  <div className="flex-1 h-px bg-neon-green/20" />
                  <span className="text-xs font-mono text-neon-green border border-neon-green/30 px-2 py-0.5 rounded">ELSE → Step 7</span>
                  <div className="flex-1 h-px bg-neon-green/20" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}