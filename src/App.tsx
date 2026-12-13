import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ActivePage, Language, MenuItem } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import GallerySection from './components/GallerySection';
import FindUsSection from './components/FindUsSection';
import ReservationSection from './components/ReservationSection';
import AdminPanel from './components/AdminPanel';
import AgeGate from './components/AgeGate';
import { ApiService } from './services/api';

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [activeSection, setActiveSection] = useState<'top' | 'menu' | 'find-us'>('top');
  const [currentTime, setCurrentTime] = useState<string>('18:00:00');
  const [language, setLanguage] = useState<Language>('pl');

  // Menu items state with backend sync
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);

  useEffect(() => {
    const fetchMenu = async () => {
      const data = await ApiService.getMenuItems();
      setMenuItems(data);
    };
    fetchMenu();
  }, []);

  // Keep <html lang="..."> synced with selected language
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const handleAddMenuItem = async (item: MenuItem) => {
    setMenuItems([item, ...menuItems]);
    const updated = await ApiService.addMenuItem(item);
    setMenuItems(updated);
  };

  const handleDeleteMenuItem = async (id: string) => {
    setMenuItems(menuItems.filter((item) => item.id !== id));
    const updated = await ApiService.deleteMenuItem(id);
    setMenuItems(updated);
  };

  const handleResetMenu = async () => {
    const defaultMenu = await ApiService.resetMenu();
    setMenuItems(defaultMenu);
  };

  const scrollToSection = (section: 'top' | 'menu' | 'find-us') => {
    setActiveSection(section);
    if (section === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(section);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNavigateHomeSection = (section: 'top' | 'menu' | 'find-us') => {
    if (activePage !== 'home') {
      setActivePage('home');
      setActiveSection(section);
      setTimeout(() => {
        scrollToSection(section);
      }, 180);
    } else {
      scrollToSection(section);
    }
  };

  // Scroll to top when switching to reservation or admin views
  useEffect(() => {
    if (activePage !== 'home') {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [activePage]);

  // Handle direct url navigation and redirect /admin to admin screen
  useEffect(() => {
    const checkAdminNavigation = () => {
      const path = window.location.pathname;
      const hash = window.location.hash;
      const search = window.location.search;

      if (
        path === '/admin' ||
        path.endsWith('/admin') ||
        path.endsWith('/admin/') ||
        hash === '#/admin' ||
        hash === '#admin' ||
        search.includes('page=admin')
      ) {
        setActivePage('admin');

        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, '', '/');
        }
      }
    };

    checkAdminNavigation();
    window.addEventListener('popstate', checkAdminNavigation);
    return () => {
      window.removeEventListener('popstate', checkAdminNavigation);
    };
  }, []);

  // Kraków timezone ticking clock (Europe/Warsaw)
  useEffect(() => {
    const updateTime = () => {
      try {
        const formattedTime = new Date().toLocaleTimeString('en-GB', {
          timeZone: 'Europe/Warsaw',
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        });
        setCurrentTime(formattedTime);
      } catch {
        const d = new Date();
        const hour = (d.getUTCHours() + 2) % 24;
        const mins = d.getUTCMinutes().toString().padStart(2, '0');
        const secs = d.getUTCSeconds().toString().padStart(2, '0');
        setCurrentTime(`${hour.toString().padStart(2, '0')}:${mins}:${secs}`);
      }
    };

    updateTime();
    const intervalId = setInterval(updateTime, 1000);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="bg-black min-h-screen text-[#F4F0EA] flex flex-col font-sans select-none selection:bg-[#cbbba0] selection:text-black antialiased relative">
      <AgeGate language={language} />

      {/* Decorative vertical outer grid lines */}
      <div className="absolute inset-y-0 left-4 md:left-8 w-px bg-neutral-950 pointer-events-none z-10" />
      <div className="absolute inset-y-0 right-4 md:right-8 w-px bg-neutral-950 pointer-events-none z-10" />

      {/* Main Header */}
      <Header
        activePage={activePage}
        activeSection={activeSection}
        onNavigateHomeSection={handleNavigateHomeSection}
        setActivePage={setActivePage}
        currentTime={currentTime}
        language={language}
        setLanguage={setLanguage}
      />

      {/* Main Layout Area */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            {activePage === 'home' && (
              <>
                <Hero
                  onExploreMenu={() => handleNavigateHomeSection('menu')}
                  setActivePage={setActivePage}
                  language={language}
                />
                <MenuSection language={language} menuItems={menuItems} />
                <GallerySection language={language} />
                <FindUsSection
                  language={language}
                  onReserveClick={() => setActivePage('reservation')}
                />
              </>
            )}

            {activePage === 'reservation' && <ReservationSection language={language} />}

            {activePage === 'admin' && (
              <AdminPanel
                language={language}
                menuItems={menuItems}
                onAddMenuItem={handleAddMenuItem}
                onDeleteMenuItem={handleDeleteMenuItem}
                onResetMenu={handleResetMenu}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Persistent Footer */}
      <Footer
        onNavigateHomeSection={handleNavigateHomeSection}
        setActivePage={setActivePage}
        language={language}
      />
    </div>
  );
}
