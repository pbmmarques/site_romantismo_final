import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { AnimatePresence } from 'framer-motion';
import { Toaster } from '@/components/ui/toaster';

import HomePage from '@/pages/HomePage';
import BeautyAndTheBeastPage from '@/pages/BeautyAndTheBeastPage';
import TangledPage from '@/pages/TangledPage';
import FrozenPage from '@/pages/FrozenPage';
import MoanaPage from '@/pages/MoanaPage';
import PocahontasPage from '@/pages/PocahontasPage';
import ConclusionPage from '@/pages/ConclusionPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const navigateTo = (page) => {
    setCurrentPage(page);
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage navigateTo={navigateTo} />;
      case 'bela-fera':
        return <BeautyAndTheBeastPage goBack={() => navigateTo('home')} />;
      case 'enrolados':
        return <TangledPage goBack={() => navigateTo('home')} />;
      case 'frozen':
        return <FrozenPage goBack={() => navigateTo('home')} />;
      case 'moana':
        return <MoanaPage goBack={() => navigateTo('home')} />;
      case 'pocahontas':
        return <PocahontasPage goBack={() => navigateTo('home')} />;
      case 'conclusao':
        return <ConclusionPage goBack={() => navigateTo('home')} />;
      default:
        return <HomePage navigateTo={navigateTo} />;
    }
  };

  return (
    <div className="font-sans">
      <Helmet>
        <title>Romantismo na Disney - Análise Literária</title>
        <meta name="description" content="Explore as manifestações do Romantismo nos clássicos filmes da Disney através de análises profundas de A Bela e a Fera, Enrolados, Frozen, Moana e Pocahontas." />
      </Helmet>
      
      <AnimatePresence mode="wait">
        {renderCurrentPage()}
      </AnimatePresence>
      
      <Toaster />
    </div>
  );
}

export default App;