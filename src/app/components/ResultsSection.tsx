import React from 'react';

const results = [
  { label: 'HC-SR04 Accuracy', value: 'Consistent within 2–400cm range', status: '✅', color: '#00ff88' },
  { label: 'Detection Latency', value: 'Objects < 20cm trigger buzzer within 500ms', status: '✅', color: '#00ff88' },
  { label: 'DHT11 Stability', value: 'Stable under normal indoor conditions', status: '✅', color: '#00ff88' },
  { label: 'I2C LCD Address', value: '0x27 confirmed — clean 16-char output', status: '✅', color: '#00ff88' },
  { label: 'False Triggers', value: 'Zero false positives across all test cycles', status: '✅', color: '#00ff88' },
  { label: 'Missed Detections', value: 'No missed detections in validation tests', status: '✅', color: '#00ff88' },
];

export default function ResultsSection() {
  return (
    <section id="results" className="py-20 px-6 relative overflow-hidden">
      <div className="absolute inset-0 grid-tech-bg opacity-20" />
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16 reveal">
          <div className="section-label mb-3">Results & Output</div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
            Validated <span className="neon-text-green">Test Results</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            All components tested under real indoor conditions. Results confirmed across multiple test cycles.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* LCD Mockups */}
          <div className="reveal reveal-left space-y-6">
            <h3 className="text-lg font-bold text-foreground mb-6">LCD Output Mockups</h3>

            {/* Standby state */}
            <div className="glass-card p-6 rounded-xl border border-neon-green/20">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full bg-neon-green" />
                <span className="text-xs text-neon-green uppercase tracking-wider font-bold">Standby State</span>
              </div>
              <div className="relative">
                <div className="absolute -inset-2 rounded-lg bg-neon-green/5 blur-sm" />
                <div className="relative lcd-screen text-base leading-loose">
                  <div className="tracking-widest">No Object<span className="opacity-30">_______</span></div>
                  <div className="tracking-widest">Monitoring...<span className="opacity-30">___</span></div>
                </div>
              </div>
              <div className="mt-4 text-xs text-muted-foreground">
                Condition: distance = 0 OR ≥ 20cm · Buzzer: OFF
              </div>
            </div>

            {/* Detection state */}
            <div className="glass-card p-6 rounded-xl border border-neon-red/20">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full bg-neon-red animate-pulse" />
                <span className="text-xs text-neon-reduppercase tracking-wider font-bold">Detection State</span>
              </div>
              <div className="relative">
                <div className="absolute -inset-2 rounded-lg bg-neon-red/5 blur-sm" />
                <div className="relative lcd-screen text-base leading-loose">
                  <div className="tracking-widest">D: 12cm<span className="opacity-30">_________</span></div>
                  <div className="tracking-widest">T: 28.0 H: 65.0<span className="opacity-30">_</span></div>
                </div>
              </div>
              <div className="mt-4 text-xs text-muted-foreground">
                Condition: 0 &lt; distance &lt; 20cm · Buzzer: ON
              </div>
            </div>
          </div>

          {/* Validation results */}
          <div className="reveal reveal-right">
            <h3 className="text-lg font-bold text-foreground mb-6">Validation Checklist</h3>
            <div className="space-y-3">
              {results?.map((r, i) => (
                <div
                  key={r?.label}
                  className="glass-card p-4 rounded-xl border border-border/50 flex items-start gap-4 hover:border-neon-green/30 transition-all duration-300 hover:-translate-x-1"
                  style={{ transitionDelay: `${i * 0.05}s` }}
                >
                  <span className="text-lg flex-shrink-0">{r?.status}</span>
                  <div>
                    <div className="font-bold text-sm text-foreground mb-0.5">{r?.label}</div>
                    <div className="text-xs text-muted-foreground">{r?.value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary stat */}
            <div className="mt-6 p-5 rounded-xl border border-neon-cyan/20 bg-neon-cyan/5 text-center">
              <div className="text-4xl font-extrabold font-mono neon-text-cyan mb-1">6/6</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider">Tests Passed · 100% Validation Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}