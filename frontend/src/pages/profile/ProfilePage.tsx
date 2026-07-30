import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import { User, ShieldCheck } from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const { user, role } = useAuth();

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-black text-white">User Profile</h1>
        <p className="text-xs text-cat-textMuted mt-1">Manage personal credentials and dealership roles</p>
      </div>

      <div className="bg-cat-cardBg border border-cat-border rounded-xl p-6 space-y-4">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-full bg-cat-yellow text-cat-black font-extrabold text-2xl flex items-center justify-center">
            {user?.username?.charAt(0).toUpperCase() || 'U'}
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">{user?.username || 'CAT User'}</h3>
            <p className="text-xs text-cat-textMuted">{user?.email || 'user@catrent.com'}</p>
            <div className="mt-2 inline-flex items-center space-x-1 bg-cat-yellow/10 text-cat-yellow text-xs font-semibold px-2 py-0.5 rounded border border-cat-yellow/30">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{role}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
