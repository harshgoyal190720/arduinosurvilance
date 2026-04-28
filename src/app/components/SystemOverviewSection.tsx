'use client';

import React, { useState } from 'react';

interface ComponentInfo {
  id: string;
  label: string;
  shortLabel: string;
  color: string;
  borderColor: string;
  glowColor: string;
  x: number;
  y: number;
  details: {
    function: string;
    pins: string;
    spec: string;
  };
}

const components: ComponentInfo[] = [
  {
    id: 'hcsr04',
    label: 'HC-SR04 Ultrasonic',
    shortLabel: 'HC-SR04',
    color: '#00f0ff',
    borderColor: 'rgba(0,240,255,0.5)',
    glowColor: 'rgba(0,240,255,0.2)',
    x: 50,
    y: 20,
    details: {
      function: 'Measures distance using ultrasonic pulses (2–400 cm)',
      pins: 'TRIG → Pin 9 · ECHO → Pin 10',
      spec: 'Formula: dist = duration × 0.034 / 2',
    },
  },
  {
    id: 'dht11',
    label: 'DHT11 Sensor',
    shortLabel: 'DHT11',
    color: '#00ff88',
    borderColor: 'rgba(0,255,136,0.5)',
    glowColor: 'rgba(0,255,136,0.2)',
    x: 50,
    y: 75,
    details: {
      function: 'Reads temperature (0–50°C) & humidity (20–90% RH)',
      pins: 'DATA → Digital Pin 2',
      spec: 'Accuracy: ±2°C temp, ±5% humidity',
    },
  },
  {
    id: 'lcd',
    label: 'I2C LCD 16×2',
    shortLabel: 'LCD 16×2',
    color: '#9d00ff',
    borderColor: 'rgba(157,0,255,0.5)',
    glowColor: 'rgba(157,0,255,0.2)',
    x: 50,
    y: 130,
    details: {
      function: 'Displays live sensor data and system status',
      pins: 'SDA → A4 · SCL → A5',
      spec: 'I2C address 0x27 · PCF8574 backpack',
    },
  },
  {
    id: 'buzzer',
    label: 'Active Buzzer',
    shortLabel: 'Buzzer',
    color: '#ff3333',
    borderColor: 'rgba(255,51,51,0.5)',
    glowColor: 'rgba(255,51,51,0.2)',
    x: 50,
    y: 185,
    details: {
      function: 'Triggers audible alert on object detection',
      pins: 'I/O → Digital Pin 8',
      spec: 'Active type — sounds on HIGH signal',
    },
  },
];

export default function SystemOverviewSection() {
  const [activeId, setActiveId] = useState<string | null>(null);

  const active = components.find((c) => c.id === activeId);

  return (
    <section id="system" className="py-20 px-6 relative overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, rgba(0,240,255,0.04) 0%, transparent 70%)' }} />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16 reveal">
          <div className="section-label mb-3">System Overview</div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
            Interactive <span className="neon-text-purple">Circuit Diagram</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Hover over each component to reveal pin connections, specifications, and functions.
          </p>
        </div>

        <div className="reveal">
          <div className="glass-card border border-border/50 rounded-2xl p-6 md:p-10">
            <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
              {/* Component nodes */}
              <div className="flex flex-col gap-4 w-full lg:w-auto">
                {components.map((comp) => (
                  <button
                    key={comp.id}
                    onMouseEnter={() => setActiveId(comp.id)}
                    onMouseLeave={() => setActiveId(null)}
                    onClick={() => setActiveId(activeId === comp.id ? null : comp.id)}
                    className="relative px-5 py-3 rounded-xl border-2 text-left transition-all duration-300 hover:-translate-x-1 hover:shadow-lg min-w-[160px]"
                    style={{
                      borderColor: activeId === comp.id ? comp.color : 'rgba(255,255,255,0.1)',
                      background: activeId === comp.id ? comp.glowColor : 'rgba(15,15,26,0.6)',
                      boxShadow: activeId === comp.id ? `0 0 20px ${comp.glowColor}` : 'none',
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: comp.color }} />
                      <span className="text-sm font-bold font-mono" style={{ color: activeId === comp.id ? comp.color : '#94a3b8' }}>
                        {comp.shortLabel}
                      </span>
                    </div>
                  </button>
                ))}
              </div>

              {/* SVG Connection Diagram */}
              <div className="relative flex-1 flex items-center justify-center">
                <svg viewBox="0 0 400 260" className="w-full max-w-md" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Arduino center */}
                  <rect x="150" y="90" width="100" height="80" rx="8" fill="#0d1a0d" stroke="#00ff88" strokeWidth="2" />
                  <text x="200" y="125" textAnchor="middle" fill="#00ff88" fontSize="10" fontFamily="monospace" fontWeight="bold">ARDUINO</text>
                  <text x="200" y="140" textAnchor="middle" fill="#00ff88" fontSize="8" fontFamily="monospace" opacity="0.7">UNO R3</text>
                  <text x="200" y="154" textAnchor="middle" fill="#00ff88" fontSize="7" fontFamily="monospace" opacity="0.5">ATmega328P</text>

                  {/* HC-SR04 connection */}
                  <rect x="10" y="20" width="90" height="36" rx="6" fill={activeId === 'hcsr04' ? 'rgba(0,240,255,0.15)' : '#0a0a1a'} stroke={activeId === 'hcsr04' ? '#00f0ff' : 'rgba(0,240,255,0.3)'} strokeWidth={activeId === 'hcsr04' ? 2 : 1} />
                  <text x="55" y="40" textAnchor="middle" fill="#00f0ff" fontSize="8" fontFamily="monospace">HC-SR04</text>
                  <text x="55" y="50" textAnchor="middle" fill="#00f0ff" fontSize="6" fontFamily="monospace" opacity="0.6">Ultrasonic</text>
                  <path d="M 100 38 L 150 110" stroke="#00f0ff" strokeWidth="1.5" strokeDasharray="6 3" opacity={activeId === 'hcsr04' ? 1 : 0.4}>
                    {activeId === 'hcsr04' && <animate attributeName="stroke-dashoffset" values="18;0" dur="0.8s" repeatCount="indefinite" />}
                  </path>

                  {/* DHT11 connection */}
                  <rect x="10" y="90" width="90" height="36" rx="6" fill={activeId === 'dht11' ? 'rgba(0,255,136,0.15)' : '#0a0a1a'} stroke={activeId === 'dht11' ? '#00ff88' : 'rgba(0,255,136,0.3)'} strokeWidth={activeId === 'dht11' ? 2 : 1} />
                  <text x="55" y="110" textAnchor="middle" fill="#00ff88" fontSize="8" fontFamily="monospace">DHT11</text>
                  <text x="55" y="120" textAnchor="middle" fill="#00ff88" fontSize="6" fontFamily="monospace" opacity="0.6">Temp/Humidity</text>
                  <path d="M 100 108 L 150 130" stroke="#00ff88" strokeWidth="1.5" strokeDasharray="6 3" opacity={activeId === 'dht11' ? 1 : 0.4}>
                    {activeId === 'dht11' && <animate attributeName="stroke-dashoffset" values="18;0" dur="0.8s" repeatCount="indefinite" />}
                  </path>

                  {/* LCD connection */}
                  <rect x="300" y="90" width="90" height="36" rx="6" fill={activeId === 'lcd' ? 'rgba(157,0,255,0.15)' : '#0a0a1a'} stroke={activeId === 'lcd' ? '#9d00ff' : 'rgba(157,0,255,0.3)'} strokeWidth={activeId === 'lcd' ? 2 : 1} />
                  <text x="345" y="110" textAnchor="middle" fill="#9d00ff" fontSize="8" fontFamily="monospace">LCD 16×2</text>
                  <text x="345" y="120" textAnchor="middle" fill="#9d00ff" fontSize="6" fontFamily="monospace" opacity="0.6">I2C 0x27</text>
                  <path d="M 250 130 L 300 108" stroke="#9d00ff" strokeWidth="1.5" strokeDasharray="6 3" opacity={activeId === 'lcd' ? 1 : 0.4}>
                    {activeId === 'lcd' && <animate attributeName="stroke-dashoffset" values="18;0" dur="0.8s" repeatCount="indefinite" />}
                  </path>

                  {/* Buzzer connection */}
                  <rect x="300" y="170" width="90" height="36" rx="6" fill={activeId === 'buzzer' ? 'rgba(255,51,51,0.15)' : '#0a0a1a'} stroke={activeId === 'buzzer' ? '#ff3333' : 'rgba(255,51,51,0.3)'} strokeWidth={activeId === 'buzzer' ? 2 : 1} />
                  <text x="345" y="190" textAnchor="middle" fill="#ff3333" fontSize="8" fontFamily="monospace">Buzzer</text>
                  <text x="345" y="200" textAnchor="middle" fill="#ff3333" fontSize="6" fontFamily="monospace" opacity="0.6">Active · Pin 8</text>
                  <path d="M 250 150 L 300 188" stroke="#ff3333" strokeWidth="1.5" strokeDasharray="6 3" opacity={activeId === 'buzzer' ? 1 : 0.4}>
                    {activeId === 'buzzer' && <animate attributeName="stroke-dashoffset" values="18;0" dur="0.8s" repeatCount="indefinite" />}
                  </path>

                  {/* HC-SR04 top */}
                  <rect x="150" y="10" width="100" height="36" rx="6" fill={activeId === 'hcsr04' ? 'rgba(0,240,255,0.1)' : 'transparent'} stroke="rgba(0,240,255,0.2)" strokeWidth="1" strokeDasharray="4 2" />
                  <text x="200" y="28" textAnchor="middle" fill="rgba(0,240,255,0.4)" fontSize="7" fontFamily="monospace">Pins 9, 10</text>
                  <text x="200" y="40" textAnchor="middle" fill="rgba(0,240,255,0.4)" fontSize="6" fontFamily="monospace">TRIG · ECHO</text>
                  <path d="M 200 46 L 200 90" stroke="rgba(0,240,255,0.3)" strokeWidth="1" strokeDasharray="3 2" />

                  {/* Pulse circles on arduino */}
                  {[0,1,2].map(i => (
                    <circle key={i} cx="200" cy="130" r={10 + i * 8} fill="none" stroke="rgba(0,255,136,0.15)" strokeWidth="1">
                      <animate attributeName="r" values={`${10 + i*8};${18 + i*8};${10 + i*8}`} dur="3s" repeatCount="indefinite" begin={`${i * 0.8}s`} />
                      <animate attributeName="opacity" values="0.3;0;0.3" dur="3s" repeatCount="indefinite" begin={`${i * 0.8}s`} />
                    </circle>
                  ))}
                </svg>
              </div>

              {/* Detail panel */}
              <div className="w-full lg:w-64">
                {active ? (
                  <div
                    className="glass-card p-5 rounded-xl border-2 transition-all duration-300"
                    style={{ borderColor: active.borderColor, boxShadow: `0 0 20px ${active.glowColor}` }}
                  >
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-3 h-3 rounded-full animate-pulse" style={{ background: active.color }} />
                      <span className="font-bold font-mono text-sm" style={{ color: active.color }}>{active.label}</span>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Function</div>
                        <div className="text-sm text-foreground">{active.details.function}</div>
                      </div>
                      <div>
                        <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Pin Connections</div>
                        <div className="text-xs font-mono" style={{ color: active.color }}>{active.details.pins}</div>
                      </div>
                      <div>
                        <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Specification</div>
                        <div className="text-xs text-muted-foreground">{active.details.spec}</div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="glass-card p-5 rounded-xl border border-border/50 text-center">
                    <div className="text-3xl mb-3">👆</div>
                    <p className="text-sm text-muted-foreground">Hover over a component to see its details</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}