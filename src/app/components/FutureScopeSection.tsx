import React from 'react';

const futureItems = [
  {
    icon: '📶',
    title: 'Wi-Fi Connectivity',
    desc: 'ESP8266 module integration for wireless data transmission. Monitor sensor readings remotely over local network or internet.',
    tag: 'ESP8266',
    color: '#00f0ff',
    phase: 'Phase 1',
  },
  {
    icon: '📱',
    title: 'Mobile Application',
    desc: 'Dedicated smartphone app for live alerts, historical data viewing, and remote threshold configuration via Bluetooth or Wi-Fi.',
    tag: 'IoT App',
    color: '#9d00ff',
    phase: 'Phase 2',
  },
  {
    icon: '☁️',
    title: 'Cloud Data Logging',
    desc: 'SD card or cloud platform (Firebase/AWS IoT) for continuous data logging, trend analysis, and historical incident review.',
    tag: 'Cloud IoT',
    color: '#00ff88',
    phase: 'Phase 2',
  },
  {
    icon: '👁️',
    title: 'PIR Motion Sensor',
    desc: 'Passive Infrared sensor to distinguish between stationary objects and human motion — significantly reducing false positives.',
    tag: 'PIR Sensor',
    color: '#ffaa00',
    phase: 'Phase 3',
  },
  {
    icon: '🎛️',
    title: 'Configurable Threshold',
    desc: 'Push-button or potentiometer interface to dynamically adjust the 20cm detection range in the field without reprogramming.',
    tag: 'Hardware UI',
    color: '#ff3333',
    phase: 'Phase 3',
  },
];

export default function FutureScopeSection() {
  return (
    <section id="future" className="py-20 px-6 relative overflow-hidden">
      <div className="absolute inset-0 grid-tech-bg opacity-20" />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 80% 50%, rgba(157,0,255,0.07) 0%, transparent 60%)' }} />
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16 reveal">
          <div className="section-label mb-3">Future Scope</div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
            Roadmap & <span className="neon-text-purple">Enhancements</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Planned upgrades to transform this prototype into a production-grade IoT surveillance platform.
          </p>
        </div>

        {/* Timeline-style layout (not numbered vertical — horizontal phase grouping) */}
        <div className="reveal mb-10">
          <div className="flex flex-wrap gap-3 justify-center">
            {['Phase 1', 'Phase 2', 'Phase 3']?.map((phase, i) => (
              <div key={phase} className="flex items-center gap-2 px-4 py-2 rounded-full border border-border/50 glass-card">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ background: ['#00f0ff', '#9d00ff', '#ff3333']?.[i] }}
                />
                <span className="text-xs font-mono font-bold text-muted-foreground">{phase}</span>
                <span className="text-xs text-muted-foreground">
                  {['Connectivity', 'Intelligence', 'Customization']?.[i]}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {futureItems?.map((item, i) => (
            <div
              key={item?.title}
              className="reveal glass-card p-6 rounded-2xl border border-border/50 hover:-translate-y-2 hover:shadow-lg transition-all duration-400 group"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              {/* Phase badge */}
              <div className="flex items-center justify-between mb-5">
                <div
                  className="px-2 py-1 rounded-full text-xs font-mono font-bold border"
                  style={{ borderColor: `${item?.color}40`, color: item?.color, background: `${item?.color}10` }}
                >
                  {item?.phase}
                </div>
                <div
                  className="px-2 py-1 rounded-full text-xs font-bold border"
                  style={{ borderColor: `${item?.color}20`, color: `${item?.color}80`, background: `${item?.color}05` }}
                >
                  {item?.tag}
                </div>
              </div>

              {/* Icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4 transition-transform duration-300 group-hover:scale-110"
                style={{ background: `${item?.color}12`, border: `1px solid ${item?.color}25` }}
              >
                {item?.icon}
              </div>

              <h3 className="font-extrabold text-foreground mb-3 group-hover:transition-colors">
                {item?.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item?.desc}</p>

              {/* Decorative bottom line */}
              <div
                className="mt-5 h-0.5 rounded-full opacity-30 group-hover:opacity-60 transition-opacity duration-300"
                style={{ background: `linear-gradient(90deg, ${item?.color}, transparent)` }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}