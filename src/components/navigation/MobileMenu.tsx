import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { navigationItems } from './NavigationItems';
import { useNavigation } from './useNavigation';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileMenu = ({ isOpen, onClose }: MobileMenuProps) => {
  const { scrollToSection } = useNavigation();

  const handleNavigation = (sectionId: string) => {
    scrollToSection(sectionId);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: '-100%' }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: '-100%' }}
          transition={{ type: 'tween' }}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed left-0 right-0 top-0 z-50 bg-white shadow-lg dark:bg-gray-800"
        >
          <div className="p-4 max-w-7xl mx-auto">
            <button
              onClick={onClose}
              aria-label="Close navigation"
              className="absolute right-6 top-6 rounded-md p-2 text-gray-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:text-gray-300"
            >
              <X aria-hidden="true" className="h-6 w-6" />
            </button>
            <nav className="py-8">
              <ul className="space-y-4">
                {navigationItems.map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => handleNavigation(item.id)}
                      className="text-lg font-medium text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors w-full text-left px-4 py-2"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
