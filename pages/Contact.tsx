
import React, { useState, useEffect } from 'react';

interface ContactProps {
  initialInquiryText?: string;
  onClearInquiry?: () => void;
}

const Contact: React.FC<ContactProps> = ({ initialInquiryText = '', onClearInquiry }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [vision, setVision] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Sync with initialInquiryText if passed dynamically
  useEffect(() => {
    if (initialInquiryText) {
      setVision(initialInquiryText);
    }
  }, [initialInquiryText]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email) {
      alert("Veuillez renseigner votre nom et votre adresse e-mail.");
      return;
    }
    
    // Simulate successful inquiry transmission
    setIsSubmitted(true);
    
    // Clear inquiry state on parent if needed
    if (onClearInquiry) {
      onClearInquiry();
    }
  };

  return (
    <div className="pt-48 pb-60 px-12 md:px-20 min-h-screen">
      <div className="max-w-[1800px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          
          <div className="lg:col-span-6 space-y-24 fade-in-up">
            <div className="space-y-6">
              <span className="architectural-font text-[9px] opacity-40">Contact — 04</span>
              <h2 className="serif-heading text-5xl md:text-7xl italic font-light tracking-tight">Nous Joindre.</h2>
            </div>
            
            <div className="space-y-16">
              <div className="border-t border-[var(--ui-border)] pt-8 space-y-4">
                <span className="architectural-font text-[8px] opacity-30">CORRESPONDANCE GÉNÉRALE</span>
                <p className="serif-heading text-2xl md:text-3xl opacity-80">studio@alilahlou.com</p>
              </div>

              <div className="border-t border-[var(--ui-border)] pt-8 space-y-4">
                <span className="architectural-font text-[8px] opacity-30">STUDIO CASABLANCA</span>
                <p className="serif-heading text-2xl md:text-3xl opacity-80 leading-snug italic">
                  24 Rue des Alizés,<br />
                  Anfa, Casablanca
                </p>
              </div>

              <div className="border-t border-[var(--ui-border)] pt-8 space-y-4">
                <span className="architectural-font text-[8px] opacity-30">LIGNE DIRECTE</span>
                <p className="serif-heading text-2xl md:text-3xl opacity-80">+212 (0) 522 34 56 78</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-[var(--text-primary)]/5 p-12 md:p-20 rounded-sm fade-in-up" style={{ animationDelay: '0.3s' }}>
            {isSubmitted ? (
              <div className="space-y-12 h-full flex flex-col justify-center py-20">
                <div className="space-y-6">
                  <span className="architectural-font text-[9px] text-[var(--accent-main)] font-semibold tracking-widest">TRANSMISSION RÉUSSIE</span>
                  <h3 className="serif-heading text-3xl md:text-4xl italic font-light opacity-90">Merci de votre intérêt, {fullName}.</h3>
                  <p className="text-[12px] font-light opacity-60 leading-relaxed max-w-md">
                    Vos intentions architecturales ont été consignées au sein de nos registres. Ali Lahlou et l'équipe du studio étudieront votre vision avec la plus grande attention et prendront contact sous 48 heures.
                  </p>
                </div>
                <button 
                  onClick={() => {
                    setIsSubmitted(false);
                    setFullName('');
                    setEmail('');
                    setVision('');
                  }}
                  className="w-fit architectural-font text-[9px] border-b border-[var(--text-primary)] pb-2 opacity-45 hover:opacity-100 transition-opacity"
                >
                  Envoyer une autre demande
                </button>
              </div>
            ) : (
              <div className="space-y-12">
                <div className="space-y-4">
                  <h3 className="serif-heading text-3xl italic font-light opacity-90">Initier un projet</h3>
                  <p className="text-[12px] font-light opacity-50">Veuillez nous faire part de vos intentions architecturales.</p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-10">
                  <div className="border-b border-[var(--text-primary)]/20 pb-4">
                    <input 
                      type="text" 
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="NOM COMPLET" 
                      className="w-full bg-transparent outline-none architectural-font text-[10px] placeholder:opacity-30" 
                    />
                  </div>
                  <div className="border-b border-[var(--text-primary)]/20 pb-4">
                    <input 
                      type="email" 
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ADRESSE E-MAIL" 
                      className="w-full bg-transparent outline-none architectural-font text-[10px] placeholder:opacity-30" 
                    />
                  </div>
                  <div className="border-b border-[var(--text-primary)]/20 pb-4">
                    <textarea 
                      placeholder="VOTRE VISION" 
                      rows={4} 
                      value={vision}
                      onChange={(e) => setVision(e.target.value)}
                      className="w-full bg-transparent outline-none architectural-font text-[10px] placeholder:opacity-30 resize-none" 
                    />
                  </div>
                  <button 
                    type="submit"
                    className="architectural-font text-[9px] border border-[var(--text-primary)]/20 px-12 py-5 hover:bg-[var(--text-primary)] hover:text-[var(--bg-primary)] transition-all duration-700"
                  >
                    ENVOYER L'INQUIRY
                  </button>
                </form>
              </div>
            )}
            <div className="mt-24 pt-12 border-t border-[var(--text-primary)]/10">
               <p className="architectural-font text-[8px] opacity-30">ARCHIVES NUMÉRIQUES : @ALI_LAHLOU_STUDIO</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
