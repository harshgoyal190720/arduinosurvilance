import React from 'react';

const advantages = [
  {
    icon: '💰',
    title: 'Low Cost',
    desc: 'Affordable off-the-shelf components — Arduino UNO, HC-SR04, DHT11 all available under ₹1500 combined. Open-source platform eliminates licensing fees.',
    color: '#00ff88',
    stat: '₹1500',
    statLabel: 'Total Component Cost',
  },
  {
    icon: '⚡',
    title: 'Real-Time Monitoring',
    desc: '500ms continuous polling loop ensures near-instantaneous detection. Buzzer activates within one poll cycle of object entering the 20cm threshold.',
    color: '#00f0ff',
    stat: '500ms',
    statLabel: 'Response Latency',
  },
  {
    icon: '🔗',
    title: 'Multi-Sensor Integration',
    desc: 'Proximity + temperature + humidity fused into a single compact unit. I2C bus reduces wiring complexity — LCD needs only 2 data wires (SDA/SCL).',
    color: '#9d00ff',
    stat: '3',
    statLabel: 'Sensor Types Fused',
  },
  {
    icon: '📦',
    title: 'Simple & Compact',
    desc: 'Breadboard-ready design with minimal wiring. No PCB fabrication needed. Entire system fits on a standard 830-point breadboard for easy prototyping.',
    color: '#ffaa00',
    stat: '1 Board',
    statLabel: 'Breadboard Footprint',
  },
];

export default function AdvantagesSection() {
  return (
    <section id="advantages" className="py-20 px-6 relative overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(0,240,255,0.06) 0%, transparent 60%)' }} />
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16 reveal">
          <div className="section-label mb-3">Advantages</div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
            Why This <span className="neon-text-cyan">System Works</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Four core strengths that make this surveillance system practical for real-world deployment.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {advantages?.map((adv, i) => (
            <div
              key={adv?.title}
              className="reveal glass-card p-7 rounded-2xl border border-border/50 hover:border-opacity-60 hover:-translate-y-2 transition-all duration-400 group"
              style={{
                transitionDelay: `${i * 0.1}s`,
              }}
            >
              <div className="flex items-start gap-5">
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `${adv?.color}15`, border: `1px solid ${adv?.color}30` }}
                >
                  {adv?.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-extrabold text-lg text-foreground mb-2 group-hover:transition-colors" style={{ color: undefined }}>
                    <span className="group-hover:text-inherit">{adv?.title}</span>
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{adv?.desc}</p>
                  <div className="flex items-center gap-3">
                    <span className="text-xl font-extrabold font-mono" style={{ color: adv?.color }}>{adv?.stat}</span>
                    <span className="text-xs text-muted-foreground uppercase tracking-wider">{adv?.statLabel}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
