import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Bell, Home, Grid, Calendar, User } from 'lucide-react';
import { Page } from '../App';

interface NavigationProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  isMenuOpen: boolean;
  setIsMenuOpen: (isOpen: boolean) => void;
}

export default function Navigation({ currentPage, setCurrentPage, isMenuOpen, setIsMenuOpen }: NavigationProps) {
  const bottomNavItems = [
    { id: 'home' as Page, label: 'HOME', icon: Home },
    { id: 'portfolio' as Page, label: 'GALLERY', icon: Grid },
    { id: 'services' as Page, label: 'BOOK', icon: Calendar },
    { id: 'contact' as Page, label: 'PROFILE', icon: User },
  ];

  const handleNavClick = (page: Page) => {
    setCurrentPage(page);
    setIsMenuOpen(false);
  };

  return (
    <>
      {/* Top Bar */}
      <header className="sticky top-0 z-50 bg-[#F8F9FA] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <button 
            className="p-2 -ml-2 text-black"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <button 
            onClick={() => handleNavClick('home')}
            className="text-3xl text-[#D4AF37] tracking-wide"
            style={{ fontFamily: 'var(--font-signature)' }}
          >
            Supriya's Makeover
          </button>

          <button className="p-2 -mr-2 text-[#1A202C]">
            <Bell size={24} />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '-100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '-100%' }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed inset-0 z-40 bg-white pt-20 px-6 flex flex-col shadow-2xl w-64"
          >
            <nav className="flex flex-col gap-6 mt-8">
              {bottomNavItems.map((item, i) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-lg font-semibold text-left flex items-center gap-4 ${
                    currentPage === item.id ? 'text-[#D4AF37]' : 'text-gray-800'
                  }`}
                >
                  <item.icon size={20} />
                  {item.label}
                </motion.button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[#F8F9FA] border-t border-gray-200 pb-safe">
        <div className="max-w-md mx-auto flex justify-between items-center px-6 h-16">
          {bottomNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`flex flex-col items-center justify-center w-16 gap-1 transition-colors ${
                  isActive ? 'text-[#D4AF37]' : 'text-[#A0AEC0] hover:text-gray-600'
                }`}
              >
                <Icon size={24} className={isActive ? 'fill-current' : ''} />
                <span className="text-[10px] font-bold tracking-wider">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
