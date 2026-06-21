
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Work from './pages/Work';
import Contact from './pages/Contact';
import { Page, AppTheme, Project } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('HOME');
  const [theme, setTheme] = useState<AppTheme>('classic');
  const [inquiryText, setInquiryText] = useState<string>('');

  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const handleInquireProject = (project: Project) => {
    const formattedMessage = `Bonjour Ali,\n\nJe suis particulièrement inspiré(e) par votre étude de cas : "${project.title}" (${project.location}, ${project.year}) à base de ${project.materials.join(', ')}.\n\nJe souhaiterais vous confier l'analyse d'un projet similaire et planifier une première correspondance.\n\nCordialement.`;
    setInquiryText(formattedMessage);
    setCurrentPage('CONTACT');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'HOME': 
        return (
          <Home 
            onInquireProject={handleInquireProject} 
            onNavigateToWork={() => setCurrentPage('WORK')} 
          />
        );
      case 'ABOUT': 
        return <About />;
      case 'WORK': 
        return (
          <Work 
            onInquireProject={handleInquireProject} 
          />
        );
      case 'CONTACT': 
        return (
          <Contact 
            initialInquiryText={inquiryText} 
            onClearInquiry={() => setInquiryText('')} 
          />
        );
      default: 
        return (
          <Home 
            onInquireProject={handleInquireProject} 
            onNavigateToWork={() => setCurrentPage('WORK')} 
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-[#968161] selection:text-white transition-opacity duration-[2000ms]">
      <Navbar 
        activePage={currentPage} 
        setActivePage={setCurrentPage} 
        currentTheme={theme}
        setTheme={setTheme}
      />
      
      <main className="flex-grow">
        <div key={currentPage} className="animate-[museumEntry_3s_cubic-bezier(0.16,1,0.3,1)]">
          {renderPage()}
        </div>
      </main>

      <Footer />
      
      <style>{`
        @keyframes museumEntry {
          from { opacity: 0; filter: blur(15px); }
          to { opacity: 1; filter: blur(0); }
        }
      `}</style>
    </div>
  );
};

export default App;
