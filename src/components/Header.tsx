import { useState } from 'react';
import { Mail, Menu } from 'lucide-react';
import { MobileMenu } from './navigation/MobileMenu';
import { DesktopMenu } from './navigation/DesktopMenu';

export const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed z-10 w-full border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <p className="text-xl font-bold text-gray-900 dark:text-white transition-colors">
            Adnan Habib
          </p>
          
          <div className="flex items-center space-x-8">
            <DesktopMenu />
            <div className="flex items-center space-x-4">
              <a
                href="mailto:hello@adnanhabib.co.uk"
                aria-label="Email Adnan Habib"
                className="flex items-center space-x-2 rounded-md p-2 text-gray-600 transition-colors hover:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:text-gray-300 dark:hover:text-white"
              >
                <Mail aria-hidden="true" className="h-5 w-5" />
              </a>
              <button
                className="rounded-md p-2 text-gray-600 transition-colors hover:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:text-gray-300 dark:hover:text-white md:hidden"
                aria-label="Open navigation"
                onClick={() => setIsMobileMenuOpen(true)}
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileMenu 
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </>
  );
};
