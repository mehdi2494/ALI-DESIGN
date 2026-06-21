
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="pt-48 pb-40 px-12 md:px-20">
      <div className="max-w-[2000px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-32 items-start">
          
          <div className="lg:col-span-6 space-y-24 fade-in-up">
            <div className="space-y-8">
              <span className="architectural-font text-[9px] opacity-40">Le Studio — 01</span>
              <h2 className="serif-heading text-5xl md:text-7xl italic font-light leading-tight">Ali Lahlou.</h2>
            </div>
            
            <div className="space-y-12 text-sm font-light leading-relaxed max-w-xl text-[var(--text-primary)]/80">
              <p className="text-2xl md:text-3xl italic serif-heading opacity-90 leading-snug">
                "Nous concevons des espaces qui respirent, des lieux où l'histoire rencontre l'intimité du présent."
              </p>
              
              <p>
                Fondé en 2015 à Casablanca, le studio d'Ali Lahlou s'est rapidement imposé comme une référence en architecture d'intérieur haute couture. Après une formation rigoureuse entre Paris et Barcelone, et une expérience décisive à New York au sein de Drew McGukin Interiors, Ali a rapporté au Maroc une vision cosmopolite alliée à un respect profond pour l'héritage local.
              </p>
              
              <p>
                Chaque projet est une exploration sensorielle. Nous ne nous contentons pas de décorer des pièces ; nous sculptons des environnements où chaque matériau, chaque ombre et chaque texture est choisi avec une intention quasi-méditative.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-12 border-t border-[var(--ui-border)] pt-16">
              <div className="space-y-4">
                <span className="architectural-font text-[9px] opacity-40">Disciplines</span>
                <ul className="text-[11px] font-light space-y-2">
                  <li>Architecture d'Intérieur</li>
                  <li>Curation d'Art</li>
                  <li>Design de Mobilier</li>
                  <li>Conseil Stratégique</li>
                </ul>
              </div>
              <div className="space-y-4">
                <span className="architectural-font text-[9px] opacity-40">Rayonnement</span>
                <ul className="text-[11px] font-light space-y-2">
                  <li>Casablanca — Studio</li>
                  <li>Marrakech</li>
                  <li>Paris</li>
                  <li>Barcelone</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-16 fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div className="aspect-[4/5] image-reveal bg-black/5 shadow-sm">
              <img 
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=90&w=1600" 
                alt="Portrait Creative"
                className="w-full h-full object-cover grayscale opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-[2s]"
              />
            </div>
            <div className="grid grid-cols-2 gap-10">
              <div className="aspect-square image-reveal rounded-sm">
                <img src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="Process Detail" />
              </div>
              <div className="aspect-square image-reveal rounded-sm mt-12">
                <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="Atmospheric Detail" />
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default About;
