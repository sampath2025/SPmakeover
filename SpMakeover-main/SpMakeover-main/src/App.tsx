import { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import Navigation from './components/Navigation';
import Home from './components/Home';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Admin from './components/Admin';

export type Page = 'home' | 'services' | 'portfolio' | 'contact' | 'admin';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const navigateToPortfolio = (category: string = 'All') => {
    setActiveCategory(category);
    setCurrentPage('portfolio');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home setPage={setCurrentPage} navigateToPortfolio={navigateToPortfolio} />;
      case 'services':
        return <Services setPage={setCurrentPage} />;
      case 'portfolio':
        return <Portfolio activeCategory={activeCategory} setActiveCategory={setActiveCategory} />;
      case 'contact':
        return <Contact setPage={setCurrentPage} />;
      case 'admin':
        return <Admin />;
      default:
        return <Home setPage={setCurrentPage} navigateToPortfolio={navigateToPortfolio} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#1A202C] flex flex-col font-sans overflow-x-hidden">
      <Navigation 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
      />
      
      <main className="flex-grow pb-16">
        <AnimatePresence mode="wait">
          {renderPage()}
        </AnimatePresence>
      </main>
    </div>
  );
}
