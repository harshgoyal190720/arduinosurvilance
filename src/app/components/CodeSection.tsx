'use client';

import React, { useState } from 'react';

const CODE_LINES = [
  { type: 'comment', text: '// Arduino Surveillance Monitoring System' },
  { type: 'comment', text: '// Lovely Professional University — CSE Dept' },
  { type: 'normal', text: '' },
  { type: 'keyword', text: '#include ', extra: { type: 'string', text: '<Wire.h>' } },
  { type: 'keyword', text: '#include ', extra: { type: 'string', text: '<LiquidCrystal_I2C.h>' } },
  { type: 'keyword', text: '#include ', extra: { type: 'string', text: '<DHT.h>' } },
  { type: 'normal', text: '' },
  { type: 'type', text: 'LiquidCrystal_I2C ', extra: { type: 'function', text: 'lcd(0x27, 16, 2)' } },
  { type: 'normal', text: '' },
  { type: 'define', text: '#define DHTPIN 2' },
  { type: 'define', text: '#define DHTTYPE DHT11' },
  { type: 'type', text: 'DHT ', extra: { type: 'function', text: 'dht(DHTPIN, DHTTYPE)' } },
  { type: 'normal', text: '' },
  { type: 'define', text: '#define TRIG 9' },
  { type: 'define', text: '#define ECHO 10' },
  { type: 'define', text: '#define BUZZER 8' },
  { type: 'normal', text: '' },
  { type: 'type', text: 'int ', extra: { type: 'normal', text: 'distance;' } },
  { type: 'normal', text: '' },
  { type: 'type', text: 'void ', extra: { type: 'function', text: 'setup()' }, suffix: ' {' },
  { type: 'normal', text: '  lcd.begin(); lcd.backlight();' },
  { type: 'normal', text: '  dht.begin();' },
  { type: 'normal', text: '  pinMode(TRIG, OUTPUT);' },
  { type: 'normal', text: '  pinMode(ECHO, INPUT);' },
  { type: 'normal', text: '  pinMode(BUZZER, OUTPUT);' },
  { type: 'normal', text: '}' },
  { type: 'normal', text: '' },
  { type: 'type', text: 'void ', extra: { type: 'function', text: 'loop()' }, suffix: ' {' },
  { type: 'normal', text: '  distance = getDistance();' },
  { type: 'keyword', text: '  if ', extra: { type: 'normal', text: '(distance > 0 && distance < 20) {' } },
  { type: 'type', text: '    float ', extra: { type: 'normal', text: 'temp = dht.readTemperature();' } },
  { type: 'type', text: '    float ', extra: { type: 'normal', text: 'hum = dht.readHumidity();' } },
  { type: 'normal', text: '    if (isnan(temp)||isnan(hum)){temp=0;hum=0;}' },
  { type: 'normal', text: '    digitalWrite(BUZZER, HIGH);' },
  { type: 'normal', text: '    lcd.clear();' },
  { type: 'normal', text: '    lcd.setCursor(0,0);' },
  { type: 'normal', text: '    lcd.print("D:"); lcd.print(distance);' },
  { type: 'normal', text: '    lcd.print("cm");' },
  { type: 'normal', text: '    lcd.setCursor(0,1);' },
  { type: 'normal', text: '    lcd.print("T:"); lcd.print(temp);' },
  { type: 'normal', text: '    lcd.print(" H:"); lcd.print(hum);' },
  { type: 'normal', text: '    delay(500);' },
  { type: 'normal', text: '  } else {' },
  { type: 'normal', text: '    digitalWrite(BUZZER, LOW);' },
  { type: 'normal', text: '    lcd.clear();' },
  { type: 'normal', text: '    lcd.setCursor(0,0);' },
  { type: 'string', text: '    lcd.print("No Object");' },
  { type: 'normal', text: '    lcd.setCursor(0,1);' },
  { type: 'string', text: '    lcd.print("Monitoring...");' },
  { type: 'normal', text: '  }' },
  { type: 'normal', text: '  delay(500);' },
  { type: 'normal', text: '}' },
  { type: 'normal', text: '' },
  { type: 'type', text: 'int ', extra: { type: 'function', text: 'getDistance()' }, suffix: ' {' },
  { type: 'normal', text: '  digitalWrite(TRIG, LOW);' },
  { type: 'normal', text: '  delayMicroseconds(2);' },
  { type: 'normal', text: '  digitalWrite(TRIG, HIGH);' },
  { type: 'normal', text: '  delayMicroseconds(10);' },
  { type: 'normal', text: '  digitalWrite(TRIG, LOW);' },
  { type: 'type', text: '  long ', extra: { type: 'normal', text: 'dur = pulseIn(ECHO, HIGH, 30000);' } },
  { type: 'keyword', text: '  if ', extra: { type: 'normal', text: '(dur == 0) ' }, suffix: 'return 0;' },
  { type: 'keyword', text: '  return ', extra: { type: 'normal', text: 'dur * 0.034 / 2;' } },
  { type: 'normal', text: '}' },
];

const FULL_CODE = `#include <Wire.h>
#include <LiquidCrystal_I2C.h>
#include <DHT.h>

LiquidCrystal_I2C lcd(0x27, 16, 2);

#define DHTPIN 2
#define DHTTYPE DHT11
DHT dht(DHTPIN, DHTTYPE);

#define TRIG 9
#define ECHO 10
#define BUZZER 8

int distance;

void setup() {
  lcd.begin();
  lcd.backlight();
  dht.begin();
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  pinMode(BUZZER, OUTPUT);
}

void loop() {
  distance = getDistance();
  if (distance > 0 && distance < 20) {
    float temp = dht.readTemperature();
    float hum = dht.readHumidity();
    if (isnan(temp)||isnan(hum)){temp=0;hum=0;}
    digitalWrite(BUZZER, HIGH);
    lcd.clear();
    lcd.setCursor(0,0);
    lcd.print("D:"); lcd.print(distance);
    lcd.print("cm");
    lcd.setCursor(0,1);
    lcd.print("T:"); lcd.print(temp);
    lcd.print(" H:"); lcd.print(hum);
    delay(500);
  } else {
    digitalWrite(BUZZER, LOW);
    lcd.clear();
    lcd.setCursor(0,0);
    lcd.print("No Object");
    lcd.setCursor(0,1);
    lcd.print("Monitoring...");
  }
  delay(500);
}

int getDistance() {
  digitalWrite(TRIG, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  long dur = pulseIn(ECHO, HIGH, 30000);
  if (dur == 0) return 0;
  return dur * 0.034 / 2;
}`;

const colorMap: Record<string, string> = {
  keyword: '#ff79c6',
  type: '#8be9fd',
  string: '#f1fa8c',
  comment: '#6272a4',
  function: '#50fa7b',
  number: '#bd93f9',
  define: '#ffb86c',
  normal: '#e2e8f0',
};

export default function CodeSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(FULL_CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback: do nothing
    }
  };

  return (
    <section id="code" className="py-20 px-6 relative overflow-hidden">
      <div className="absolute inset-0 grid-tech-bg opacity-15" />

      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="text-center mb-12 reveal">
          <div className="section-label mb-3">Source Code</div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
            Arduino <span className="neon-text-cyan">Firmware</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Complete Arduino C/C++ source code. Uses Wire.h, LiquidCrystal_I2C, and Adafruit DHT libraries.
          </p>
        </div>

        <div className="reveal code-block">
          {/* Code header */}
          <div className="flex items-center justify-between px-5 py-3 border-b border-border/50 bg-muted/20">
            <div className="flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-neon-red/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-neon-green/60" />
              </div>
              <span className="text-xs font-mono text-muted-foreground ml-3">surveillance_system.ino</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-muted-foreground">Arduino C/C++</span>
              <button
                onClick={handleCopy}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border/50 text-xs font-mono transition-all duration-300 hover:border-primary/50 hover:text-primary"
                style={{ color: copied ? '#00ff88' : undefined, borderColor: copied ? 'rgba(0,255,136,0.5)' : undefined }}
              >
                {copied ? (
                  <>
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Copied!
                  </>
                ) : (
                  <>
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    Copy Code
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Code content */}
          <div className="overflow-x-auto overflow-y-auto max-h-96 p-5">
            <pre className="text-sm leading-6">
              {CODE_LINES.map((line, i) => (
                <div key={i} className="flex">
                  <span className="select-none text-muted-foreground/30 w-8 flex-shrink-0 text-right mr-4 text-xs leading-6">{i + 1}</span>
                  <span>
                    {line.type === 'comment' ? (
                      <span style={{ color: colorMap.comment }}>{line.text}</span>
                    ) : (
                      <>
                        {line.type !== 'normal' && (
                          <span style={{ color: colorMap[line.type] }}>{line.text}</span>
                        )}
                        {line.type === 'normal' && (
                          <span style={{ color: colorMap.normal }}>{line.text}</span>
                        )}
                        {line.extra && (
                          <span style={{ color: colorMap[line.extra.type] }}>{line.extra.text}</span>
                        )}
                        {line.suffix && (
                          <span style={{ color: colorMap.normal }}>{line.suffix}</span>
                        )}
                      </>
                    )}
                  </span>
                </div>
              ))}
            </pre>
          </div>
        </div>

        {/* Library info */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 reveal">
          {[
            { lib: 'Wire.h', desc: 'Built-in I2C communication for LCD', color: '#00f0ff' },
            { lib: 'LiquidCrystal_I2C.h', desc: 'High-level LCD control over I2C bus', color: '#9d00ff' },
            { lib: 'DHT.h', desc: 'Adafruit library for DHT11/DHT22 sensors', color: '#00ff88' },
          ].map((lib) => (
            <div key={lib.lib} className="glass-card p-4 rounded-xl border border-border/50 flex items-center gap-3">
              <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: lib.color }} />
              <div>
                <div className="text-xs font-mono font-bold" style={{ color: lib.color }}>{lib.lib}</div>
                <div className="text-xs text-muted-foreground">{lib.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}