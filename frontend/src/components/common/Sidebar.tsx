import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Truck,
  FileText,
  Bell,
  MapPin,
  Bot,
  BarChart3,
  User,
  Settings,
  LogOut,
  ShieldCheck,
  Building2,
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

export const Sidebar: React.FC = () => {
  const { role, logout, user } = useAuth();

  const getNavLinks = () => {
    switch (role) {
      case 'ROLE_CAT_ADMIN':
        return [
          { name: 'Admin Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
          { name: 'Fleet Inventory', path: '/equipment', icon: Truck },
          { name: 'Rentals Audit', path: '/rentals', icon: FileText },
          { name: 'Live GPS Map', path: '/maps', icon: MapPin },
          { name: 'AI Fleet Insights', path: '/ai-chat', icon: Bot },
          { name: 'Analytics & Reports', path: '/reports', icon: BarChart3 },
          { name: 'System Notifications', path: '/notifications', icon: Bell },
        ];
      case 'ROLE_DEALER':
        return [
          { name: 'Dealer Dashboard', path: '/dealer/dashboard', icon: LayoutDashboard },
          { name: 'Inventory & Stock', path: '/equipment', icon: Building2 },
          { name: 'Active Leases', path: '/rentals', icon: FileText },
          { name: 'Asset Telemetry Map', path: '/maps', icon: MapPin },
          { name: 'AI Maintenance Predictor', path: '/ai-chat', icon: Bot },
          { name: 'Notifications', path: '/notifications', icon: Bell },
        ];
      default: // CUSTOMER
        return [
          { name: 'My Dashboard', path: '/customer/dashboard', icon: LayoutDashboard },
          { name: 'Equipment Catalog', path: '/equipment', icon: Truck },
          { name: 'My Rental Bookings', path: '/rentals', icon: FileText },
          { name: 'Equipment Location', path: '/maps', icon: MapPin },
          { name: 'CAT Assistant AI', path: '/ai-chat', icon: Bot },
          { name: 'Alerts', path: '/notifications', icon: Bell },
        ];
    }
  };

  const navItems = getNavLinks();

  return (
    <aside className="w-64 bg-cat-cardBg border-r border-cat-border flex flex-col h-screen sticky top-0">
      {/* Brand Header */}
      <div className="p-5 border-b border-cat-border flex items-center space-x-3">
        <div className="w-10 h-10 bg-cat-yellow text-cat-black font-extrabold flex items-center justify-center rounded-lg text-xl tracking-tighter">
          CAT
        </div>
        <div>
          <h1 className="font-extrabold text-white text-lg tracking-wider">CATRENT</h1>
          <p className="text-xs text-cat-yellow font-medium">Asset Tracking AI</p>
        </div>
      </div>

      {/* Role Badge */}
      <div className="px-5 py-3 border-b border-cat-border/50 bg-cat-black/30 flex items-center justify-between text-xs">
        <span className="text-cat-textMuted font-medium">Logged as:</span>
        <span className="bg-cat-yellow/10 text-cat-yellow border border-cat-yellow/30 font-semibold px-2 py-0.5 rounded flex items-center space-x-1">
          <ShieldCheck className="w-3.5 h-3.5 mr-1" />
          {role === 'ROLE_CAT_ADMIN' ? 'CAT Admin' : role === 'ROLE_DEALER' ? 'Dealer' : 'Customer'}
        </span>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-cat-yellow text-cat-black font-bold shadow-md shadow-cat-yellow/10'
                    : 'text-gray-300 hover:bg-cat-accentGray hover:text-white'
                }`
              }
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Footer Profile & Logout */}
      <div className="p-4 border-t border-cat-border space-y-2">
        <NavLink
          to="/profile"
          className="flex items-center space-x-3 p-2 rounded-lg text-gray-300 hover:bg-cat-accentGray text-sm"
        >
          <User className="w-4 h-4 text-cat-yellow" />
          <span className="truncate">{user?.username || 'My Profile'}</span>
        </NavLink>
        <button
          onClick={logout}
          className="w-full flex items-center space-x-3 p-2 rounded-lg text-rose-400 hover:bg-rose-500/10 text-sm font-medium transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};
