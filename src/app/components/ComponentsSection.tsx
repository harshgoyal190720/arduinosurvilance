'use client';

import React, { useState } from 'react';
import AppImage from '@/components/ui/AppImage';

interface Component {
  id: string;
  name: string;
  shortName: string;
  color: string;
  glowColor: string;
  image: string;
  imageAlt: string;
  category: string;
  specs: {label: string;value: string;}[];
  description: string;
  colSpan?: string;
}

const components: Component[] = [
{
  id: 'arduino',
  name: 'Arduino UNO R3',
  shortName: 'Arduino UNO',
  color: '#00ff88',
  glowColor: 'rgba(0,255,136,0.2)',
  image: "https://images.unsplash.com/photo-1621136429581-bf0890d5ac22",
  imageAlt: 'Green Arduino UNO microcontroller board on dark surface with visible circuit traces and USB port',
  category: 'Microcontroller',
  description: 'ATmega328P-based board with 14 digital I/O (6 PWM), 6 analog inputs, 16MHz crystal, programmable via Arduino C/C++.',
  specs: [
  { label: 'MCU', value: 'ATmega328P' },
  { label: 'Digital I/O', value: '14 (6 PWM)' },
  { label: 'Clock', value: '16 MHz' },
  { label: 'Flash', value: '32KB' }]

},
{
  id: 'hcsr04',
  name: 'HC-SR04 Ultrasonic',
  shortName: 'HC-SR04',
  color: '#00f0ff',
  glowColor: 'rgba(0,240,255,0.2)',
  image: "https://images.unsplash.com/photo-1656454300703-889c028be15e",
  imageAlt: 'Close-up of electronic circuit board components in dim blue light showing sensor modules and connections',
  category: 'Distance Sensor',
  description: 'Emits 40kHz ultrasonic bursts on 10µs TRIG pulse. ECHO returns HIGH proportional to travel time. Threshold: 20cm.',
  specs: [
  { label: 'Range', value: '2–400 cm' },
  { label: 'TRIG Pulse', value: '10 µs' },
  { label: 'Timeout', value: '30,000 µs' },
  { label: 'Formula', value: 'dur×0.034/2' }]

},
{
  id: 'dht11',
  name: 'DHT11 Sensor',
  shortName: 'DHT11',
  color: '#00ff88',
  glowColor: 'rgba(0,255,136,0.2)',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1f7a1580b-1773925130704.png",
  imageAlt: 'Electronic sensor component on dark circuit board with blue ambient lighting and glowing traces',
  category: 'Environmental Sensor',
  description: 'Single-wire digital temperature and humidity sensor. DATA connects to Digital Pin 2. Uses Adafruit DHT library.',
  specs: [
  { label: 'Temp Range', value: '0–50°C (±2°C)' },
  { label: 'Humidity', value: '20–90% RH (±5%)' },
  { label: 'Data Pin', value: 'Digital Pin 2' },
  { label: 'Protocol', value: 'Single-wire' }]

},
{
  id: 'lcd',
  name: 'I2C LCD 16×2',
  shortName: 'LCD Display',
  color: '#9d00ff',
  glowColor: 'rgba(157,0,255,0.2)',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_11972879f-1775498196644.png",
  imageAlt: 'Technology workspace with bright display screen showing data readouts in a dark room environment',
  category: 'Output Display',
  description: 'PCF8574 I2C backpack at address 0x27. Displays 16 chars × 2 lines. SDA → A4, SCL → A5. Controlled via LiquidCrystal_I2C library.',
  specs: [
  { label: 'Address', value: '0x27' },
  { label: 'Characters', value: '16 × 2' },
  { label: 'SDA', value: 'Pin A4' },
  { label: 'SCL', value: 'Pin A5' }],

  colSpan: 'md:col-span-1'
},
{
  id: 'buzzer',
  name: 'Active Buzzer Module',
  shortName: 'Buzzer',
  color: '#ff3333',
  glowColor: 'rgba(255,51,51,0.2)',
  image: "https://images.unsplash.com/photo-1489436969537-cf0c1dc69cba",
  imageAlt: 'Server rack with blinking red indicator lights in a dark data center with dramatic lighting',
  category: 'Alert Output',
  description: 'Active buzzer generates sound internally when powered. No tone library needed. Simply digitalWrite(8, HIGH) to activate.',
  specs: [
  { label: 'Type', value: 'Active (internal oscillator)' },
  { label: 'I/O Pin', value: 'Digital Pin 8' },
  { label: 'Activate', value: 'HIGH signal' },
  { label: 'Deactivate', value: 'LOW signal' }],

  colSpan: 'md:col-span-2'
}];


export default function ComponentsSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section id="components" className="py-20 px-6 relative overflow-hidden">
      <div className="absolute inset-0 grid-tech-bg opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16 reveal">
          <div className="section-label mb-3">Components</div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
            Hardware <span className="neon-text-cyan">Breakdown</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Five off-the-shelf components working in concert to deliver real-time surveillance monitoring.
          </p>
        </div>

        {/* BENTO GRID AUDIT:
             Array has 5 cards: [Arduino, HC-SR04, DHT11, LCD, Buzzer]
             Row 1 (3 cols): [col-1: Arduino cs-1] [col-2: HC-SR04 cs-1] [col-3: DHT11 cs-1]
             Row 2 (3 cols): [col-1: LCD cs-1] [col-2+3: Buzzer cs-2]
             Placed 5/5 cards ✓
          */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Row 1: Arduino, HC-SR04, DHT11 */}
          {components.slice(0, 3).map((comp, i) =>
          <div
            key={comp.id}
            className="reveal group relative glass-card border rounded-2xl overflow-hidden cursor-pointer transition-all duration-400 hover:-translate-y-2"
            style={{
              transitionDelay: `${i * 0.1}s`,
              borderColor: hoveredId === comp.id ? `${comp.color}60` : 'rgba(255,255,255,0.06)',
              boxShadow: hoveredId === comp.id ? `0 0 30px ${comp.glowColor}, 0 8px 32px rgba(0,0,0,0.4)` : '0 8px 32px rgba(0,0,0,0.2)'
            }}
            onMouseEnter={() => setHoveredId(comp.id)}
            onMouseLeave={() => setHoveredId(null)}>

              {/* Image */}
              <div className="relative h-40 overflow-hidden">
                <AppImage
                src={comp.image}
                alt={comp.imageAlt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, 33vw" />

                <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom, ${comp.color}10, rgba(10,10,15,0.8))` }} />
                {/* Category badge */}
                <div className="absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-bold border" style={{ borderColor: `${comp.color}50`, color: comp.color, background: `${comp.color}15` }}>
                  {comp.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-extrabold text-foreground mb-2 group-hover:transition-colors" style={{ color: hoveredId === comp.id ? comp.color : undefined }}>
                  {comp.name}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{comp.description}</p>

                {/* Specs */}
                <div className="grid grid-cols-2 gap-2">
                  {comp.specs.map((spec) =>
                <div key={spec.label} className="bg-muted/50 rounded-lg px-2 py-1.5">
                      <div className="text-xs text-muted-foreground">{spec.label}</div>
                      <div className="text-xs font-bold font-mono" style={{ color: comp.color }}>{spec.value}</div>
                    </div>
                )}
                </div>
              </div>
            </div>
          )}

          {/* Row 2: LCD (col-span-1) + Buzzer (col-span-2) */}
          {/* LCD */}
          <div
            key={components[3].id}
            className="reveal group relative glass-card border rounded-2xl overflow-hidden cursor-pointer transition-all duration-400 hover:-translate-y-2 md:col-span-1"
            style={{
              transitionDelay: '0.3s',
              borderColor: hoveredId === components[3].id ? `${components[3].color}60` : 'rgba(255,255,255,0.06)',
              boxShadow: hoveredId === components[3].id ? `0 0 30px ${components[3].glowColor}, 0 8px 32px rgba(0,0,0,0.4)` : '0 8px 32px rgba(0,0,0,0.2)'
            }}
            onMouseEnter={() => setHoveredId(components[3].id)}
            onMouseLeave={() => setHoveredId(null)}>

            <div className="relative h-40 overflow-hidden">
              <AppImage
                src={components[3].image}
                alt={components[3].imageAlt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, 33vw" />

              <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom, ${components[3].color}10, rgba(10,10,15,0.8))` }} />
              <div className="absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-bold border" style={{ borderColor: `${components[3].color}50`, color: components[3].color, background: `${components[3].color}15` }}>
                {components[3].category}
              </div>
            </div>
            <div className="p-5">
              <h3 className="font-extrabold text-foreground mb-2" style={{ color: hoveredId === components[3].id ? components[3].color : undefined }}>
                {components[3].name}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{components[3].description}</p>
              <div className="grid grid-cols-2 gap-2">
                {components[3].specs.map((spec) =>
                <div key={spec.label} className="bg-muted/50 rounded-lg px-2 py-1.5">
                    <div className="text-xs text-muted-foreground">{spec.label}</div>
                    <div className="text-xs font-bold font-mono" style={{ color: components[3].color }}>{spec.value}</div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Buzzer (col-span-2) */}
          <div
            key={components[4].id}
            className="reveal group relative glass-card border rounded-2xl overflow-hidden cursor-pointer transition-all duration-400 hover:-translate-y-2 md:col-span-2"
            style={{
              transitionDelay: '0.4s',
              borderColor: hoveredId === components[4].id ? `${components[4].color}60` : 'rgba(255,255,255,0.06)',
              boxShadow: hoveredId === components[4].id ? `0 0 30px ${components[4].glowColor}, 0 8px 32px rgba(0,0,0,0.4)` : '0 8px 32px rgba(0,0,0,0.2)'
            }}
            onMouseEnter={() => setHoveredId(components[4].id)}
            onMouseLeave={() => setHoveredId(null)}>

            <div className="flex flex-col md:flex-row h-full">
              <div className="relative h-40 md:h-auto md:w-64 flex-shrink-0 overflow-hidden">
                <AppImage
                  src={components[4].image}
                  alt={components[4].imageAlt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 25vw" />

                <div className="absolute inset-0" style={{ background: `linear-gradient(to right, rgba(10,10,15,0), rgba(10,10,15,0.8))` }} />
                <div className="absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-bold border" style={{ borderColor: `${components[4].color}50`, color: components[4].color, background: `${components[4].color}15` }}>
                  {components[4].category}
                </div>
              </div>
              <div className="p-5 flex-1">
                <h3 className="font-extrabold text-foreground mb-2 text-lg" style={{ color: hoveredId === components[4].id ? components[4].color : undefined }}>
                  {components[4].name}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{components[4].description}</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {components[4].specs.map((spec) =>
                  <div key={spec.label} className="bg-muted/50 rounded-lg px-2 py-1.5">
                      <div className="text-xs text-muted-foreground">{spec.label}</div>
                      <div className="text-xs font-bold font-mono" style={{ color: components[4].color }}>{spec.value}</div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

}