
import React, { useState } from 'react';
import { Project } from '../types';
import { PROJECTS } from '../constants';
import ProjectDetail from '../components/ProjectDetail';
import { X, ArrowRight } from 'lucide-react';

interface HomeProps {
  onInquireProject?: (project: Project) => void;
  onNavigateToWork?: () => void;
}

interface MaterialStudy {
  id: string;
  name: string;
  subtitle: string;
  imageUrl: string;
  description: string;
  provenance: string;
}

const Home: React.FC<HomeProps> = ({ onInquireProject, onNavigateToWork }) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeMaterial, setActiveMaterial] = useState<MaterialStudy | null>(null);

  // Curate 3 majestic projects to display on the Home page
  const featuredProjects = PROJECTS.slice(0, 3);

  // Tactile Material database
  const materialStudies: MaterialStudy[] = [
    {
      id: '1',
      name: 'Marbre de Calacatta',
      subtitle: 'Sculpture & Lumière',
      imageUrl: 'https://images.unsplash.com/photo-1615529328331-f8917597711f?auto=format&fit=crop&q=80&w=800',
      description: 'Marbre d’exception aux veines grisées et dorées, extrait des carrières historiques de Carrare. Nous le traitons en surfaces continues ou en blocs massifs sculptés pour refléter la lumière rasante de manière diffuse.',
      provenance: 'Toscane, Italie'
    },
    {
      id: '2',
      name: 'Pierre de Taza',
      subtitle: 'Ancrage Minéral',
      imageUrl: 'https://images.unsplash.com/photo-1544161515-4ae6ce6ca67d?auto=format&fit=crop&q=80&w=800',
      description: 'Roche calcaire locale de caractère, sélectionnée pour sa texture poreuse et sa teinte sable doré. Sa mise en œuvre brute matifie la pièce et instaure un dialogue direct avec l’artisanat de taille traditionnel.',
      provenance: 'Moyen Atlas, Maroc'
    },
    {
      id: '3',
      name: 'Chêne Brut Sablé',
      subtitle: 'Rhythm & Fibre',
      imageUrl: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&q=80&w=800',
      description: 'Chêne sablé à haute densité issu de forêts éco-gérées. Le brossage mécanique de la fibre révèle des cernes accidentés et veloutés au toucher, conférant une chaleur et une élégance acoustique inégalée.',
      provenance: 'Forêts Certifiées'
    },
    {
      id: '4',
      name: 'Tissage d’Atlas',
      subtitle: 'Douceur Sensorielle',
      imageUrl: 'https://images.unsplash.com/photo-1615873968403-89e068628265?auto=format&fit=crop&q=80&w=800',
      description: 'Fibres de laine brute peignée et de lin épais, tissées pièce par pièce au sein de coopératives féminines du Moyen Atlas. Ce tissu absorbe les ondes résiduelles et apporte une intimité tactile unique.',
      provenance: 'Coopératives d’Ourika'
    }
  ];

  const handleInquire = (project: Project) => {
    setSelectedProject(null);
    if (onInquireProject) {
      onInquireProject(project);
    }
  };

  return (
    <div className="pb-40">
      {/* Hero Section - Full Cinematic View */}
      <section className="h-[90vh] w-full px-12 md:px-20 pt-32 mb-40">
        <div className="w-full h-full image-reveal relative fade-in-up">
          <img 
            src="https://images.unsplash.com/photo-1600607687940-4e7a6a357d29?auto=format&fit=crop&q=95&w=2400" 
            className="w-full h-full object-cover"
            alt="Atelier Study"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/5"></div>
          <div className="absolute bottom-12 left-12 md:left-20">
             <span className="architectural-font text-[9px] text-white opacity-80 mb-2 block">Casablanca — 2025</span>
             <h2 className="serif-heading text-white text-3xl md:text-5xl italic font-light">L'Essence de l'Espace.</h2>
          </div>
        </div>
      </section>

      {/* Featured Story Section */}
      <section className="px-12 md:px-20 mb-60 max-w-[1800px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
        <div className="lg:col-span-4 space-y-12 fade-in-up" style={{ animationDelay: '0.3s' }}>
          <span className="architectural-font text-[8px] opacity-40 block">NOTRE MANIFESTE</span>
          <h3 className="serif-heading text-4xl md:text-6xl italic leading-tight opacity-90">Un dialogue entre <br/>hier et demain.</h3>
          <p className="text-[13px] text-[var(--text-primary)]/60 font-light leading-relaxed max-w-sm">
            Notre approche est une quête d'intemporalité. Nous croyons que chaque intérieur doit raconter une histoire unique, nourrie par l'artisanat d'art, le silence visuel et la lumière naturelle sculpturale.
          </p>
          <div className="pt-8">
            <button 
              onClick={onNavigateToWork}
              className="group flex items-center gap-3 architectural-font text-[9px] border-b border-[var(--text-primary)] pb-2 opacity-40 hover:opacity-100 transition-opacity"
            >
              Parcourir les projets
              <ArrowRight size={10} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
        <div className="lg:col-span-8 flex justify-end">
          <div className="w-full lg:w-[85%] aspect-[16/10] image-reveal fade-in-up" style={{ animationDelay: '0.6s' }}>
            <img 
              src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=90&w=1600" 
              className="w-full h-full object-cover"
              alt="Narrative Space"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Featured Projects Gallery - New Section */}
      <section className="mb-60 px-12 md:px-20">
        <div className="max-w-[2400px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-baseline border-b border-[var(--ui-border)] pb-8 mb-20">
            <h4 className="serif-heading text-3xl italic opacity-80">Projets Vedettes</h4>
            <span className="architectural-font text-[8px] opacity-30">Curation d’Exception</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-20">
            {featuredProjects.map((project, idx) => (
              <div 
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer space-y-6 fade-in-up"
                style={{ animationDelay: `${idx * 0.2}s` }}
              >
                <div className="relative aspect-[3/4] image-reveal overflow-hidden bg-black/5">
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="w-full h-full object-cover" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/5 opacity-40 group-hover:opacity-0 transition-opacity duration-[1.5s]"></div>
                </div>
                <div className="flex justify-between items-baseline pt-4 border-t border-[var(--ui-border)]">
                  <div className="space-y-1">
                    <span className="architectural-font text-[8px] opacity-30">{project.category}</span>
                    <h5 className="serif-heading text-xl font-light opacity-90 group-hover:italic transition-all duration-[800ms]">{project.title}</h5>
                  </div>
                  <button className="architectural-font text-[8px] opacity-0 group-hover:opacity-40 transition-opacity">
                    VOIR L’ÉTUDE
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tactile Studies Section - Upgraded and fully interactive */}
      <section className="mb-60 px-12 md:px-20">
        <div className="max-w-[2000px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-baseline border-b border-[var(--ui-border)] pb-8 mb-20">
            <h4 className="serif-heading text-3xl italic opacity-80">Études Tactiles</h4>
            <span className="architectural-font text-[8px] opacity-30">Curation de Matières (Cliquer pour explorer)</span>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {materialStudies.map((mat, index) => (
              <div 
                key={mat.id}
                onClick={() => setActiveMaterial(mat)}
                className={`group cursor-pointer flex flex-col space-y-4 ${index % 2 === 1 ? 'mt-12' : ''}`}
              >
                <div className="aspect-[3/4] image-reveal w-full overflow-hidden bg-black/5 relative shadow-sm">
                  <img src={mat.imageUrl} className="w-full h-full object-cover" alt={mat.name} referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-[var(--text-primary)]/0 group-hover:bg-[var(--text-primary)]/5 transition-colors duration-700"></div>
                </div>
                <div className="flex justify-between items-baseline pt-2 border-t border-transparent group-hover:border-[var(--ui-border)] transition-colors duration-[1s]">
                  <p className="architectural-font text-[8px] opacity-40">{mat.name}</p>
                  <span className="text-[7px] architectural-font opacity-20 group-hover:opacity-60 transition-opacity">DÉCOUVRIR →</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vertical Image Triptych */}
      <section className="px-12 md:px-20 mb-60 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
        <div className="space-y-6 fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div className="aspect-[3/4] image-reveal">
            <img src="https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover" alt="Detail 1" referrerPolicy="no-referrer" />
          </div>
          <span className="architectural-font text-[8px] opacity-30">TEXTURE — LIN ET TERRE CUITE</span>
        </div>
        <div className="space-y-6 mt-20 fade-in-up" style={{ animationDelay: '0.4s' }}>
          <div className="aspect-[3/4] image-reveal">
            <img src="https://images.unsplash.com/photo-1594913785162-e6786b42dea3?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover" alt="Detail 2" referrerPolicy="no-referrer" />
          </div>
          <span className="architectural-font text-[8px] opacity-30">RYTHME — L'ÉQUILIBRE DES FORMES</span>
        </div>
        <div className="space-y-6 fade-in-up" style={{ animationDelay: '0.6s' }}>
          <div className="aspect-[3/4] image-reveal">
            <img src="https://images.unsplash.com/photo-1513519245088-0e12902e35ca?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover" alt="Detail 3" referrerPolicy="no-referrer" />
          </div>
          <span className="architectural-font text-[8px] opacity-30">CLARTÉ — L'ART DE LA LUMIÈRE</span>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-60 px-12 text-center bg-white/30">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="w-12 h-[1px] bg-[var(--text-primary)]/20 mx-auto"></div>
          <h4 className="serif-heading text-3xl md:text-5xl italic font-light leading-snug">
            "Le design est le silence rendu visible."
          </h4>
          <p className="architectural-font text-[9px] opacity-30">— Ali Lahlou</p>
        </div>
      </section>

      {/* Case study modal detail view */}
      {selectedProject && (
        <ProjectDetail 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)}
          onInquire={handleInquire}
        />
      )}

      {/* Tactile Material stories custom minimal modal */}
      {activeMaterial && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-[var(--bg-primary)]/80 backdrop-blur-xl flex justify-center items-center p-8">
          <div 
            className="absolute inset-0 bg-black/5 cursor-pointer" 
            onClick={() => setActiveMaterial(null)}
          />
          <div className="relative w-full max-w-2xl bg-[var(--bg-primary)] border border-[var(--ui-border)] p-8 md:p-16 shadow-2xl rounded-sm z-10 space-y-8 animate-[museumEntry_1s_cubic-bezier(0.16,1,0.3,1)]">
            <div className="flex justify-between items-center border-b border-[var(--ui-border)] pb-4">
              <span className="architectural-font text-[8px] opacity-40">Matimathèque d’Atelier</span>
              <button 
                onClick={() => setActiveMaterial(null)}
                className="group flex items-center gap-2 architectural-font text-[9px] opacity-50 hover:opacity-100 transition-opacity"
              >
                Fermer <X size={12} className="group-hover:rotate-90 transition-transform duration-75" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-5 aspect-[3/4] overflow-hidden rounded-sm relative">
                <img src={activeMaterial.imageUrl} alt={activeMaterial.name} className="w-full h-full object-cover" />
              </div>
              <div className="md:col-span-7 space-y-6">
                <div>
                  <span className="text-[8px] architectural-font text-[var(--accent-main)] font-semibold">{activeMaterial.subtitle}</span>
                  <h3 className="serif-heading text-2xl md:text-3xl font-light opacity-90 mt-1">{activeMaterial.name}</h3>
                </div>
                <p className="text-xs font-light leading-relaxed text-[var(--text-primary)]/80">
                  {activeMaterial.description}
                </p>
                <div className="border-t border-[var(--ui-border)] pt-4">
                  <span className="text-[7px] architectural-font opacity-40 block">PROVENANCE / SOURCE</span>
                  <p className="text-xs font-light">{activeMaterial.provenance}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
