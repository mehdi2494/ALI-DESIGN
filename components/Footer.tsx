
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white/50 text-[var(--text-primary)] py-40 px-12 md:px-20 border-t border-[var(--ui-border)]">
      <div className="max-w-[2400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 mb-32">
          
          <div className="lg:col-span-4 space-y-12">
            <h2 className="serif-heading text-3xl italic font-light">Ali Lahlou Design.</h2>
            <p className="text-[12px] font-light leading-relaxed max-w-xs opacity-60">
              Un studio dédié à l'architecture d'intérieur, la direction artistique et la curation d'art. Basé à Casablanca, avec une vision globale.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-16">
            <div className="space-y-6">
              <h4 className="architectural-font text-[9px] opacity-40">Contact</h4>
              <ul className="text-[11px] font-light space-y-3">
                <li><a href="mailto:studio@alilahlou.com" className="hover:opacity-40 transition-opacity">studio@alilahlou.com</a></li>
                <li>+212 (0) 522 34 56 78</li>
                <li className="pt-4 opacity-40">Casablanca, Maroc</li>
              </ul>
            </div>
            <div className="space-y-6">
              <h4 className="architectural-font text-[9px] opacity-40">Suivre</h4>
              <ul className="text-[11px] font-light space-y-3">
                <li><a href="#" className="hover:opacity-40 transition-opacity">Instagram</a></li>
                <li><a href="#" className="hover:opacity-40 transition-opacity">Pinterest</a></li>
                <li><a href="#" className="hover:opacity-40 transition-opacity">LinkedIn</a></li>
              </ul>
            </div>
            <div className="space-y-6">
              <h4 className="architectural-font text-[9px] opacity-40">Lettre</h4>
              <p className="text-[11px] font-light opacity-60 italic mb-4">Inscrivez-vous pour nos archives périodiques.</p>
              <div className="border-b border-[var(--ui-border)] pb-2 flex justify-between items-center">
                <input 
                  type="email" 
                  placeholder="E-MAIL" 
                  className="bg-transparent outline-none text-[10px] architectural-font w-full"
                />
                <button className="architectural-font text-[9px] opacity-40">→</button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-[var(--ui-border)] text-[9px] architectural-font opacity-30">
          <p>© 2025 ALI LAHLOU — TOUS DROITS RÉSERVÉS.</p>
          <div className="flex gap-10 mt-6 md:mt-0 uppercase tracking-widest">
            <a href="#">Confidentialité</a>
            <a href="#">Mentions Légales</a>
            <a href="#">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
