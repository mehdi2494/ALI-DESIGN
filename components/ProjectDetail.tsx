import React, { useState } from 'react';
import { Project, Page } from '../types';
import { X, MapPin, Calendar, Compass, ArrowRight } from 'lucide-react';

interface ProjectDetailProps {
  project: Project;
  onClose: () => void;
  onInquire: (project: Project) => void;
}

const ProjectDetail: React.FC<ProjectDetailProps> = ({ project, onClose, onInquire }) => {
  const [activeImage, setActiveImage] = useState<string>(project.imageUrl);
  const [hoveredMaterial, setHoveredMaterial] = useState<string | null>(null);

  const images = [project.imageUrl, ...project.secondaryImages];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[var(--bg-primary)]/80 backdrop-blur-xl flex justify-end">
      {/* Backdrop overlay */}
      <div 
        className="absolute inset-0 bg-black/10 cursor-pointer" 
        onClick={onClose}
      />

      {/* Slide-over panel */}
      <div className="relative w-full lg:w-[65%] min-h-screen bg-[var(--bg-primary)] border-l border-[var(--ui-border)] shadow-2xl z-10 flex flex-col justify-between animate-[slideIn_1.2s_cubic-bezier(0.16,1,0.3,1)]">
        
        {/* Header toolbar */}
        <div className="sticky top-0 bg-[var(--bg-primary)]/90 backdrop-blur-md px-8 md:px-16 py-8 border-b border-[var(--ui-border)] flex justify-between items-center z-20">
          <span className="architectural-font text-[9px] opacity-40">Étude de Cas — N°{project.id}</span>
          <button 
            onClick={onClose}
            className="group flex items-center gap-3 architectural-font text-[9px] opacity-50 hover:opacity-100 transition-all duration-500"
          >
            Fermer 
            <X size={14} className="group-hover:rotate-90 transition-transform duration-700" />
          </button>
        </div>

        {/* Dynamic Content */}
        <div className="flex-grow px-8 md:px-16 py-12 md:py-20 space-y-24 max-w-5xl mx-auto">
          
          {/* Hero Section of the case study */}
          <div className="space-y-6">
            <span className="architectural-font text-[9px] text-[var(--accent-main)] font-semibold tracking-widest">{project.category}</span>
            <h2 className="serif-heading text-4xl md:text-6xl font-light tracking-tight">{project.title}</h2>
          </div>

          {/* Metadata Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 border-y border-[var(--ui-border)] py-8">
            <div className="space-y-2">
              <span className="text-[8px] architectural-font opacity-40 flex items-center gap-2">
                <MapPin size={10} className="text-[var(--accent-main)]" /> Lieu
              </span>
              <p className="text-xs font-light opacity-80">{project.location}</p>
            </div>
            <div className="space-y-2">
              <span className="text-[8px] architectural-font opacity-40 flex items-center gap-2">
                <Calendar size={10} className="text-[var(--accent-main)]" /> Année
              </span>
              <p className="text-xs font-light opacity-80">{project.year}</p>
            </div>
            <div className="space-y-2">
              <span className="text-[8px] architectural-font opacity-40 flex items-center gap-2">
                <Compass size={10} className="text-[var(--accent-main)]" /> Superficie
              </span>
              <p className="text-xs font-light opacity-80">{project.surface}</p>
            </div>
            <div className="space-y-2">
              <span className="text-[8px] architectural-font opacity-40">Statut</span>
              <p className="text-xs font-light opacity-80">Livré</p>
            </div>
          </div>

          {/* Immersive Gallery Section */}
          <div className="space-y-6">
            <div className="relative aspect-[16/10] image-reveal w-full overflow-hidden bg-black/5">
              <img 
                src={activeImage} 
                alt={project.title} 
                className="w-full h-full object-cover rounded-sm transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Gallery Thumbnails */}
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-none">
              {images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImage(img)}
                  className={`relative flex-shrink-0 w-24 md:w-32 aspect-[3/2] overflow-hidden rounded-sm transition-all duration-700 ${
                    activeImage === img ? 'opacity-100 ring-1 ring-[var(--text-primary)] ring-offset-4 ring-offset-[var(--bg-primary)]' : 'opacity-40 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`Perspective ${index + 1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          </div>

          {/* Narrative & Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-20 pt-8">
            {/* Conceptual description */}
            <div className="md:col-span-7 space-y-6 text-sm font-light leading-relaxed text-[var(--text-primary)]/80">
              <span className="architectural-font text-[8px] opacity-40 tracking-wider block">Le Concept Spatial</span>
              <p className="text-[14px]">
                {project.description}
              </p>
              <p className="text-[13px] opacity-60">
                La lumière zénithale joue le rôle d'un matériau invisible, sculptant chaque relief et exaltant le caractère sculptural des cloisons. Les lignes de fuite ont été conçues de façon continue pour inspirer un sentiment d'infini et de tranquillité.
              </p>
            </div>

            {/* Tactile Material Palette showcase */}
            <div className="md:col-span-5 space-y-6">
              <span className="architectural-font text-[8px] opacity-40 tracking-wider block">Signature Matérielle</span>
              <div className="flex flex-col gap-3">
                {project.materials.map((mat, i) => (
                  <div
                    key={i}
                    onMouseEnter={() => setHoveredMaterial(mat)}
                    onMouseLeave={() => setHoveredMaterial(null)}
                    className="relative px-4 py-4 border border-[var(--ui-border)] rounded hover:bg-[var(--text-primary)]/5 hover:border-[var(--text-primary)]/30 transition-all duration-500 cursor-default flex justify-between items-center"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-[9px] opacity-30">0{i+1}</span>
                      <p className="text-xs font-light tracking-wide">{mat}</p>
                    </div>
                    {hoveredMaterial === mat && (
                      <span className="text-[8px] architectural-font opacity-40 scale-95 transition-all">Texture Tactile</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Call to action footer bar */}
        <div className="bg-[var(--text-primary)]/5 border-t border-[var(--ui-border)] px-8 md:px-16 py-12 flex flex-col md:flex-row justify-between items-center gap-8 mt-20">
          <div className="space-y-2 text-center md:text-left">
            <h4 className="serif-heading text-lg font-light opacity-90">Inspiré par cette étude de cas ?</h4>
            <p className="text-[11px] font-light opacity-50">Collaborons pour sculpter votre propre espace d’exception.</p>
          </div>
          <button 
            onClick={() => onInquire(project)}
            className="group flex items-center gap-4 bg-[var(--text-primary)] text-[var(--bg-primary)] px-8 py-4 text-[10px] architectural-font hover:opacity-90 active:scale-95 transition-all duration-500 rounded-sm"
          >
            Prendre contact
            <ArrowRight size={12} className="group-hover:translate-x-2 transition-transform duration-500" />
          </button>
        </div>

      </div>

      <style>{`
        @keyframes slideIn {
          from { transform: translateX(100%); filter: blur(5px); }
          to { transform: translateX(0); filter: blur(0); }
        }
        .scrollbar-none::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-none {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default ProjectDetail;
