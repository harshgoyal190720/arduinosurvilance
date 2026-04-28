import React from 'react';

const highlights = [
  { icon: '📡', label: 'Ultrasonic Detection', desc: '2–400 cm range via HC-SR04 SONAR' },
  { icon: '🌡️', label: 'Environmental Sensing', desc: 'Temp 0–50°C & Humidity 20–90% RH' },
  { icon: '📺', label: 'LCD Display', desc: '16×2 I2C at 0x27 for live readouts' },
  { icon: '🔔', label: 'Active Buzzer Alert', desc: 'Triggers within 500ms of detection' },
];

const stats = [
  { value: '20cm', label: 'Alert Threshold', color: 'text-neon-red' },
  { value: '500ms', label: 'Polling Rate', color: 'text-neon-cyan' },
  { value: '4', label: 'Integrated Sensors', color: 'text-neon-purple' },
  { value: '99%', label: 'Detection Accuracy', color: 'text-neon-green' },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 px-6 border-t border-border/50 relative overflow-hidden">
      <div className="absolute inset-0 grid-tech-bg opacity-30" />
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <div className="section-label mb-3">About the Project</div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
            Smart Surveillance, <span className="neon-text-cyan">Simplified</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            A compact, low-cost embedded system that integrates proximity detection and environmental monitoring into a single Arduino-based unit — ideal for indoor surveillance applications.
          </p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {stats?.map((stat, i) => (
            <div
              key={stat?.label}
              className={`reveal glass-card p-6 text-center border border-border/50 hover:border-primary/30 transition-all duration-300 hover:-translate-y-1`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className={`text-3xl font-extrabold font-mono ${stat?.color} mb-1`}>{stat?.value}</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider">{stat?.label}</div>
            </div>
          ))}
        </div>

        {/* Feature highlights */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {highlights?.map((h, i) => (
            <div
              key={h?.label}
              className="reveal glass-card p-6 border border-border/50 hover:border-primary/30 hover:-translate-y-2 transition-all duration-300 group"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300 inline-block">{h?.icon}</div>
              <h3 className="font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{h?.label}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{h?.desc}</p>
            </div>
          ))}
        </div>

        {/* System concept infographic */}
        <div className="mt-16 reveal">
          <div className="glass-card p-8 border border-border/50 rounded-2xl">
            <div className="text-center mb-8">
              <div className="section-label mb-2">System Architecture</div>
              <h3 className="text-xl font-bold text-foreground">How the System Connects</h3>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
              {/* Sensor inputs */}
              <div className="flex flex-col gap-3">
                {['HC-SR04', 'DHT11']?.map((s) => (
                  <div key={s} className="px-4 py-2.5 rounded-lg border border-primary/30 bg-primary/5 text-xs font-mono text-primary font-bold text-center min-w-[100px]">
                    {s}
                  </div>
                ))}
              </div>
              {/* Arrow */}
              <div className="flex flex-col items-center gap-1">
                <svg width="48" height="16" viewBox="0 0 48 16" fill="none">
                  <path d="M 0 8 L 40 8" stroke="#00f0ff" strokeWidth="1.5" strokeDasharray="4 2" />
                  <path d="M 36 4 L 44 8 L 36 12" fill="#00f0ff" opacity="0.8" />
                </svg>
                <span className="text-xs text-muted-foreground">Input</span>
              </div>
              {/* Arduino center */}
              <div className="px-8 py-5 rounded-xl border-2 border-neon-green/50 bg-neon-green/5 text-center shadow-neon-green">
                <div className="text-neon-green font-extrabold font-mono text-sm">ARDUINO</div>
                <div className="text-neon-green/60 font-mono text-xs">UNO R3</div>
                <div className="text-neon-green/40 font-mono text-[10px]">ATmega328P</div>
              </div>
              {/* Arrow */}
              <div className="flex flex-col items-center gap-1">
                <svg width="48" height="16" viewBox="0 0 48 16" fill="none">
                  <path d="M 0 8 L 40 8" stroke="#9d00ff" strokeWidth="1.5" strokeDasharray="4 2" />
                  <path d="M 36 4 L 44 8 L 36 12" fill="#9d00ff" opacity="0.8" />
                </svg>
                <span className="text-xs text-muted-foreground">Output</span>
              </div>
              {/* Outputs */}
              <div className="flex flex-col gap-3">
                {['LCD Display', 'Buzzer']?.map((s) => (
                  <div key={s} className="px-4 py-2.5 rounded-lg border border-accent/30 bg-accent/5 text-xs font-mono text-accent font-bold text-center min-w-[100px]">
                    {s}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}