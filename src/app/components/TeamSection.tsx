import React from 'react';
import AppImage from '@/components/ui/AppImage';

const teamMembers = [{
  name: 'Aksh Tuteja',
  id: '12515742',
  role: 'Hardware Integration',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1ae0f3431-1763296290027.png",
  imageAlt: 'Young male engineering student, confident expression, professional portrait on neutral background',
  color: '#ffaa00',
  initials: 'AT'
},
{
  name: 'Prince Sahu',
  id: '12508888',
  role: 'Software(Coding)',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1ccf84a23-1763296755798.png",
  imageAlt: 'Young Indian male student with short dark hair, professional expression, neutral background',
  color: '#00f0ff',
  initials: 'PS'
},{
  name: 'Hardeep Saini',
  id: '12505830',
  role: 'Components Testing',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1d4884314-1763296936686.png",
  imageAlt: 'Young male student with professional demeanor, dark hair, clean background portrait',
  color: '#00ff88',
  initials: 'HS'
},
{
  name: 'Tom Joseph',
  id: '12505294',
  role: 'Debugging',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_127e9981c-1763294845290.png",
  imageAlt: 'Young male engineering student with calm expression, professional attire, light background',
  color: '#9d00ff',
  initials: 'TJ'
}];


export default function TeamSection() {
  return (
    <section id="team" className="py-20 px-6 relative overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, rgba(0,240,255,0.04) 0%, transparent 70%)' }} />
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16 reveal">
          <div className="section-label mb-3">The Team</div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
            Built by <span className="neon-text-cyan">Engineers</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Department of Computer Science and Engineering, Lovely Professional University, Punjab, India.
          </p>
        </div>

        {/* BENTO GRID AUDIT:
             Array has 4 cards: [Prince Sahu, Tom Joseph, Hardeep Saini, Aksh Tuteja]
             Row 1 (4 cols): [col-1: Prince cs-1] [col-2: Tom cs-1] [col-3: Hardeep cs-1] [col-4: Aksh cs-1]
             Placed 4/4 cards ✓
          */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers?.map((member, i) =>
          <div
            key={member?.id}
            className="reveal glass-card rounded-2xl border border-border/50 overflow-hidden hover:-translate-y-3 hover:shadow-lg transition-all duration-400 group"
            style={{ transitionDelay: `${i * 0.1}s` }}>

              {/* Photo */}
              <div className="relative h-52 overflow-hidden bg-muted">
                <AppImage
                src={member?.image}
                alt={member?.imageAlt}
                fill
                className="object-cover object-top transition-transform duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />

                {/* Gradient overlay */}
                <div
                className="absolute inset-0"
                style={{ background: `linear-gradient(to bottom, transparent 50%, rgba(10,10,15,0.9))` }} />

                {/* Color accent line */}
                <div
                className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: member?.color, boxShadow: `0 0 10px ${member?.color}` }} />

              </div>

              {/* Info */}
              <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-extrabold text-foreground text-base">{member?.name}</h3>
                    <div className="text-xs font-mono text-muted-foreground mt-0.5">{member?.role}</div>
                  </div>
                  <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-extrabold font-mono flex-shrink-0"
                  style={{ background: `${member?.color}15`, color: member?.color, border: `1px solid ${member?.color}30` }}>

                    {member?.initials}
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-3 border-t border-border/30">
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: member?.color }} />
                  <span className="text-xs font-mono text-muted-foreground">ID: {member?.id}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* University badge */}
        <div className="mt-12 reveal text-center">
          <div className="inline-flex items-center gap-4 glass-card px-8 py-5 rounded-2xl border border-border/50">
            <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
              <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
              </svg>
            </div>
            <div className="text-left">
              <div className="text-sm font-bold text-foreground">Lovely Professional University</div>
              <div className="text-xs text-muted-foreground">Department of Computer Science and Engineering · Punjab, India</div>
            </div>
          </div>
        </div>
      </div>
    </section>);

}