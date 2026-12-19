import React from 'react';
import { navigationItems } from './NavigationItems';

export const DesktopMenu = () => {
  return (
    <nav className="hidden md:flex space-x-8">
      {navigationItems.map((item) => (
        <a
          href={`#${item.id}`}
          key={item.id}
          className="rounded-md px-2 py-1 text-gray-600 transition-colors hover:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:text-gray-300 dark:hover:text-white"
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
};
