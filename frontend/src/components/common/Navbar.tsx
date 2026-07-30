import React from 'react';
import { Bell, Search, QrCode, User } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

interface NavbarProps {
  onOpenQRScanner?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenQRScanner }) => {
  const { user } = useAuth();

  return (
    <header className="h-16 bg-cat-cardBg border-b border-cat-border px-6 flex items-center justify-between sticky top-0 z-20">
      {/* Search Input */}
      <div className="flex items-center w-96 relative">
        <Search className="w-4 h-4 text-cat-textMuted absolute left-3" />
        <input
          type="text"
          placeholder="Search equipment model, serial number, rental code..."
          className="w-full bg-cat-black border border-cat-border rounded-lg pl-9 pr-4 py-2 text-sm text-white placeholder-cat-textMuted focus:outline-none focus:border-cat-yellow transition-all"
        />
      </div>

      {/* Right Controls */}
      <div className="flex items-center space-x-4">
        {/* QR Code Action Button */}
        <button
          onClick={onOpenQRScanner}
          className="flex items-center space-x-2 bg-cat-black hover:bg-cat-accentGray border border-cat-border text-cat-yellow px-3 py-1.5 rounded-lg text-sm font-semibold transition-all"
        >
          <QrCode className="w-4 h-4" />
          <span>Scan QR</span>
        </button>

        {/* Notifications Icon */}
        <button className="relative p-2 text-gray-300 hover:text-white hover:bg-cat-accentGray rounded-lg transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-cat-yellow rounded-full animate-ping"></span>
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-cat-yellow rounded-full"></span>
        </button>

        <div className="h-6 w-px bg-cat-border"></div>

        {/* User Pill */}
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-full bg-cat-yellow text-cat-black font-bold flex items-center justify-center text-sm shadow-md">
            {user?.username?.charAt(0).toUpperCase() || 'U'}
          </div>
          <div className="hidden md:block text-left">
            <div className="text-sm font-semibold text-white leading-tight">{user?.username || 'CAT User'}</div>
            <div className="text-xs text-cat-textMuted">{user?.email || 'user@catrent.com'}</div>
          </div>
        </div>
      </div>
    </header>
  );
};
