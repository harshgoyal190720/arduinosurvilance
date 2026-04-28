import React from 'react';

export default function WorkingModesSection() {
  return (
    <section id="modes" className="py-20 px-6 relative overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 30% 50%, rgba(255,51,51,0.05) 0%, transparent 50%), radial-gradient(ellipse at 70% 50%, rgba(0,255,136,0.05) 0%, transparent 50%)' }} />
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16 reveal">
          <div className="section-label mb-3">Working Modes</div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
            Two <span className="neon-text-cyan">Operating States</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            The system continuously evaluates distance readings every 500ms and switches between these two states automatically.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Detection Mode */}
          <div className="reveal reveal-left glass-card rounded-2xl p-8 border-2 border-neon-red/30 animate-alert-pulse hover:-translate-y-2 transition-transform duration-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-4 h-4 rounded-full bg-neon-red animate-pulse" style={{ boxShadow: '0 0 15px rgba(255,51,51,0.8)' }} />
              <span className="text-neon-red font-extrabold text-xl tracking-wide font-mono">DETECTION MODE</span>
            </div>

            <div className="mb-6 p-4 rounded-xl border border-neon-red/20 bg-neon-red/5">
              <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Trigger Condition</div>
              <div className="font-mono text-neon-red font-bold text-sm">0cm &lt; distance &lt; 20cm</div>
            </div>

            <div className="space-y-4 mb-8">
              {[
                { icon: '🔔', label: 'Buzzer', value: 'ON (HIGH)', color: '#ff3333' },
                { icon: '📺', label: 'LCD Line 1', value: 'D: Xcm', color: '#ff8800' },
                { icon: '📺', label: 'LCD Line 2', value: 'T: X H: X', color: '#ff8800' },
                { icon: '🌡️', label: 'DHT11', value: 'Queried (NaN → 0)', color: '#ff3333' },
                { icon: '⏱️', label: 'Poll Interval', value: '500ms', color: '#94a3b8' },
              ]?.map((item) => (
                <div key={item?.label} className="flex items-center justify-between py-2 border-b border-border/30">
                  <div className="flex items-center gap-3">
                    <span className="text-lg">{item?.icon}</span>
                    <span className="text-sm text-muted-foreground">{item?.label}</span>
                  </div>
                  <span className="text-sm font-mono font-bold" style={{ color: item?.color }}>{item?.value}</span>
                </div>
              ))}
            </div>

            {/* LCD Preview */}
            <div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2">LCD Output Preview</div>
              <div className="lcd-screen text-sm">
                <div>D: 12cm</div>
                <div>T: 28.0 H: 65.0</div>
              </div>
            </div>
          </div>

          {/* Standby Mode */}
          <div className="reveal reveal-right glass-card rounded-2xl p-8 border-2 border-neon-green/30 animate-standby-glow hover:-translate-y-2 transition-transform duration-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-4 h-4 rounded-full bg-neon-green" style={{ boxShadow: '0 0 15px rgba(0,255,136,0.6)' }} />
              <span className="text-neon-green font-extrabold text-xl tracking-wide font-mono">STANDBY MODE</span>
            </div>

            <div className="mb-6 p-4 rounded-xl border border-neon-green/20 bg-neon-green/5">
              <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Trigger Condition</div>
              <div className="font-mono text-neon-green font-bold text-sm">distance = 0 OR distance ≥ 20cm</div>
            </div>

            <div className="space-y-4 mb-8">
              {[
                { icon: '🔕', label: 'Buzzer', value: 'OFF (LOW)', color: '#00ff88' },
                { icon: '📺', label: 'LCD Line 1', value: 'No Object', color: '#00ff88' },
                { icon: '📺', label: 'LCD Line 2', value: 'Monitoring...', color: '#00ff88' },
                { icon: '⏰', label: 'pulseIn timeout', value: '30,000 µs → 0', color: '#94a3b8' },
                { icon: '⏱️', label: 'Poll Interval', value: '500ms', color: '#94a3b8' },
              ]?.map((item) => (
                <div key={item?.label} className="flex items-center justify-between py-2 border-b border-border/30">
                  <div className="flex items-center gap-3">
                    <span className="text-lg">{item?.icon}</span>
                    <span className="text-sm text-muted-foreground">{item?.label}</span>
                  </div>
                  <span className="text-sm font-mono font-bold" style={{ color: item?.color }}>{item?.value}</span>
                </div>
              ))}
            </div>

            {/* LCD Preview */}
            <div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2">LCD Output Preview</div>
              <div className="lcd-screen text-sm">
                <div>No Object</div>
                <div>Monitoring...<span className="animate-blink">_</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}