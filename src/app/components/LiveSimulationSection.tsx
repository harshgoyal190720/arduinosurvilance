'use client';

import React, { useState, useEffect, useRef } from 'react';

interface SensorData {
  distance: number;
  temperature: number;
  humidity: number;
}

const ALERT_DATA: SensorData = { distance: 12, temperature: 28.0, humidity: 65.0 };
const STANDBY_DATA: SensorData = { distance: 0, temperature: 26.5, humidity: 58.0 };

export default function LiveSimulationSection() {
  const [isAlert, setIsAlert] = useState(false);
  const [data, setData] = useState<SensorData>(STANDBY_DATA);
  const [displayData, setDisplayData] = useState<SensorData>(STANDBY_DATA);
  const [tick, setTick] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setTick((t) => t + 1);
    }, 500);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, []);

  useEffect(() => {
    const target = isAlert ? ALERT_DATA : STANDBY_DATA;
    // Animate values toward target
    setDisplayData((prev) => ({
      distance: isAlert ? Math.max(8, Math.min(18, target.distance + (Math.random() - 0.5) * 3)) : 0,
      temperature: +(prev.temperature + (target.temperature - prev.temperature) * 0.3 + (Math.random() - 0.5) * 0.4).toFixed(1),
      humidity: +(prev.humidity + (target.humidity - prev.humidity) * 0.3 + (Math.random() - 0.5) * 0.8).toFixed(1),
    }));
  }, [tick, isAlert]);

  const toggleMode = () => setIsAlert((prev) => !prev);

  const distPct = isAlert ? Math.min(100, (displayData.distance / 20) * 100) : 0;
  const tempPct = Math.min(100, ((displayData.temperature - 0) / 50) * 100);
  const humPct = Math.min(100, ((displayData.humidity - 20) / 70) * 100);

  return (
    <section id="live-sim" className="py-20 px-6 relative overflow-hidden">
      <div
        className="absolute inset-0 transition-all duration-1000"
        style={{
          background: isAlert
            ? 'radial-gradient(ellipse at center, rgba(255,51,51,0.06) 0%, transparent 70%)'
            : 'radial-gradient(ellipse at center, rgba(0,255,136,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-12 reveal">
          <div className="section-label mb-3">Live Simulation</div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
            Real-Time <span className="neon-text-cyan">Data Dashboard</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            Toggle between Standby and Alert modes to visualise how the system responds to object detection.
          </p>

          {/* Mode toggle */}
          <button
            onClick={toggleMode}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-sm transition-all duration-500 border-2"
            style={{
              borderColor: isAlert ? '#ff3333' : '#00ff88',
              background: isAlert ? 'rgba(255,51,51,0.1)' : 'rgba(0,255,136,0.1)',
              color: isAlert ? '#ff3333' : '#00ff88',
              boxShadow: isAlert ? '0 0 30px rgba(255,51,51,0.3)' : '0 0 30px rgba(0,255,136,0.2)',
            }}
          >
            <span className={`w-3 h-3 rounded-full ${isAlert ? 'animate-pulse' : 'animate-pulse-glow'}`}
              style={{ background: isAlert ? '#ff3333' : '#00ff88' }}
            />
            {isAlert ? '🔴 ALERT MODE — Object Detected' : '🟢 STANDBY MODE — Monitoring...'}
            <span className="text-xs opacity-60">Click to toggle</span>
          </button>
        </div>

        <div className="reveal">
          {/* Dashboard */}
          <div
            className="glass-card rounded-2xl p-6 md:p-8 border-2 transition-all duration-1000"
            style={{
              borderColor: isAlert ? 'rgba(255,51,51,0.4)' : 'rgba(0,255,136,0.2)',
              animation: isAlert ? 'alertPulse 1.5s ease-in-out infinite' : 'standbyGlow 2.5s ease-in-out infinite',
            }}
          >
            {/* Status bar */}
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-border/50">
              <div className="flex items-center gap-3">
                <div className="font-mono text-sm text-muted-foreground">SYS_STATUS:</div>
                <div
                  className="px-3 py-1 rounded-full text-xs font-extrabold font-mono border"
                  style={{
                    borderColor: isAlert ? '#ff3333' : '#00ff88',
                    color: isAlert ? '#ff3333' : '#00ff88',
                    background: isAlert ? 'rgba(255,51,51,0.1)' : 'rgba(0,255,136,0.1)',
                  }}
                >
                  {isAlert ? 'DETECTION_MODE' : 'STANDBY_MODE'}
                </div>
              </div>
              <div className="font-mono text-xs text-muted-foreground flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse" />
                POLL: 500ms
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {/* Distance gauge */}
              <div className="glass-card rounded-xl p-5 border border-border/50">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">Distance</span>
                  <span className="text-xs font-mono" style={{ color: isAlert ? '#ff3333' : '#00f0ff' }}>HC-SR04</span>
                </div>
                <div className="text-4xl font-extrabold font-mono mb-2" style={{ color: isAlert ? '#ff3333' : '#00f0ff' }}>
                  {isAlert ? displayData.distance.toFixed(0) : '---'}
                  <span className="text-lg ml-1 opacity-60">cm</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                  <div
                    className="h-2 rounded-full transition-all duration-300"
                    style={{
                      width: `${distPct}%`,
                      background: isAlert ? 'linear-gradient(90deg, #ff8800, #ff3333)' : '#00f0ff',
                    }}
                  />
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  {isAlert ? `Threshold: 20cm — ALERT` : 'No object in range'}
                </div>
              </div>

              {/* Temperature gauge */}
              <div className="glass-card rounded-xl p-5 border border-border/50">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">Temperature</span>
                  <span className="text-xs font-mono text-neon-green">DHT11</span>
                </div>
                <div className="text-4xl font-extrabold font-mono neon-text-green mb-2">
                  {displayData.temperature.toFixed(1)}
                  <span className="text-lg ml-1 opacity-60">°C</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                  <div
                    className="h-2 rounded-full transition-all duration-300"
                    style={{ width: `${tempPct}%`, background: 'linear-gradient(90deg, #00ff88, #ffaa00)' }}
                  />
                </div>
                <div className="text-xs text-muted-foreground mt-1">Range: 0–50°C (±2°C)</div>
              </div>

              {/* Humidity gauge */}
              <div className="glass-card rounded-xl p-5 border border-border/50">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">Humidity</span>
                  <span className="text-xs font-mono text-neon-purple">DHT11</span>
                </div>
                <div className="text-4xl font-extrabold font-mono neon-text-purple mb-2">
                  {displayData.humidity.toFixed(1)}
                  <span className="text-lg ml-1 opacity-60">%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                  <div
                    className="h-2 rounded-full transition-all duration-300"
                    style={{ width: `${humPct}%`, background: 'linear-gradient(90deg, #9d00ff, #00f0ff)' }}
                  />
                </div>
                <div className="text-xs text-muted-foreground mt-1">Range: 20–90% RH (±5%)</div>
              </div>
            </div>

            {/* LCD mockup + Buzzer status */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* LCD */}
              <div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider mb-3">LCD Output (16×2)</div>
                <div className="lcd-screen text-sm" style={{ fontFamily: 'var(--font-mono)' }}>
                  {isAlert ? (
                    <>
                      <div>D:{displayData.distance.toFixed(0)}cm</div>
                      <div>T:{displayData.temperature.toFixed(1)} H:{displayData.humidity.toFixed(1)}</div>
                    </>
                  ) : (
                    <>
                      <div>No Object</div>
                      <div>Monitoring...<span className="animate-blink">_</span></div>
                    </>
                  )}
                </div>
              </div>

              {/* Buzzer + system indicators */}
              <div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider mb-3">System Indicators</div>
                <div className="grid grid-cols-2 gap-3">
                  <div
                    className="rounded-xl p-4 border text-center transition-all duration-500"
                    style={{
                      borderColor: isAlert ? 'rgba(255,51,51,0.5)' : 'rgba(255,255,255,0.06)',
                      background: isAlert ? 'rgba(255,51,51,0.1)' : 'rgba(15,15,26,0.6)',
                    }}
                  >
                    <div className="text-2xl mb-1">{isAlert ? '🔔' : '🔕'}</div>
                    <div className="text-xs font-mono" style={{ color: isAlert ? '#ff3333' : '#94a3b8' }}>
                      BUZZER: {isAlert ? 'ON' : 'OFF'}
                    </div>
                  </div>
                  <div
                    className="rounded-xl p-4 border text-center transition-all duration-500"
                    style={{
                      borderColor: isAlert ? 'rgba(255,51,51,0.5)' : 'rgba(0,255,136,0.3)',
                      background: isAlert ? 'rgba(255,51,51,0.1)' : 'rgba(0,255,136,0.05)',
                    }}
                  >
                    <div className="text-2xl mb-1">{isAlert ? '⚠️' : '✅'}</div>
                    <div className="text-xs font-mono" style={{ color: isAlert ? '#ff3333' : '#00ff88' }}>
                      {isAlert ? 'DETECTED' : 'CLEAR'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}