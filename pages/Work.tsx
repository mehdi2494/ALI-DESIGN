
import React, { useState } from 'react';
import { WorkCategory, Project } from '../types';
import { PROJECTS } from '../constants';
import ProjectDetail from '../components/ProjectDetail';

interface WorkProps {
  onInquireProject?: (project: Project) => void;
}

const Work: React.FC<WorkProps> = ({ onInquireProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<WorkCategory | 'ALL'>('ALL');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories: { label: string; value: WorkCategory }[] = [
    { label: 'RÉSIDENTIEL', value: 'RESIDENTIAL' },
    { label: 'HÔTELLERIE', value: 'HOSPITALITY' },
    { label: 'ATELIER', value: 'COMMERCIAL' },
    { label: 'BIEN-ÊTRE', value: 'HEALTHCARE' }
  ];

  const filteredProjects = selectedCategory === 'ALL' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === selectedCategory);

  const handleInquire = (project: Project) => {
    setSelectedProject(null);
    if (onInquireProject) {
      onInquireProject(project);
    }
  };

  return (
    <div className="pt-48 pb-60 px-12 md:px-20 min-h-screen">
      <div className="max-w-[2400px] mx-auto">
        
        {/* En-tête Archives */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-40 gap-12">
          <div className="space-y-6 fade-in-up">
            <h2 className="serif-heading text-5xl md:text-7xl italic font-light">Projets Choisis.</h2>
          </div>
          
          <div className="flex flex-wrap gap-x-12 gap-y-6 fade-in-up" style={{ animationDelay: '0.2s' }}>
            <button 
              onClick={() => setSelectedCategory('ALL')}
              className={`architectural-font text-[9px] transition-all duration-700 ${
                selectedCategory === 'ALL' ? 'opacity-100 font-bold' : 'opacity-20 hover:opacity-100'
              }`}
            >
              TOUS
            </button>
            {categories.map(cat => (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`architectural-font text-[9px] transition-all duration-700 ${
                  selectedCategory === cat.value ? 'opacity-100 font-bold' : 'opacity-20 hover:opacity-100'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grille Décalée Style Musée */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-x-24 gap-y-48">
          {filteredProjects.map((project, idx) => (
            <div 
              key={project.id} 
              onClick={() => setSelectedProject(project)}
              className={`group cursor-pointer fade-in-up ${idx % 2 === 1 ? 'md:mt-40' : ''}`}
              style={{ animationDelay: `${(idx % 2) * 0.3}s` }}
            >
              <div className="relative aspect-[3/4] md:aspect-[16/11] image-reveal mb-8 bg-black/5">
                <img 
                  src={project.imageUrl} 
                  alt={project.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/5 opacity-40 group-hover:opacity-0 transition-opacity duration-1000"></div>
              </div>
              <div className="flex justify-between items-baseline border-t border-[var(--ui-border)] pt-6">
                <div className="space-y-2">
                  <span className="architectural-font text-[8px] opacity-30">{project.category}</span>
                  <h3 className="serif-heading text-2xl font-light opacity-90 group-hover:italic transition-all duration-700">{project.title}</h3>
                </div>
                <button className="architectural-font text-[8px] opacity-0 group-hover:opacity-40 transition-opacity">
                  VOIR L'ÉTUDE
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="py-80 text-center fade-in-up">
            <p className="serif-heading italic text-2xl opacity-20">Archives en cours de curation...</p>
          </div>
        )}
      </div>

      {/* Case study modal detail view */}
      {selectedProject && (
        <ProjectDetail 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)}
          onInquire={handleInquire}
        />
      )}
    </div>
  );
};

export default Work;
