import React from 'react';
import { Outlet } from 'react-router-dom';

export const AuthLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-cat-black flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header Branding */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-cat-yellow text-cat-black font-black rounded-2xl text-2xl mb-3 shadow-lg shadow-cat-yellow/20">
            CAT
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-wide">CATRENT</h1>
          <p className="text-xs text-cat-textMuted mt-1">Smart Rental Asset Tracking & Fleet Intelligence</p>
        </div>

        <div className="bg-cat-cardBg border border-cat-border rounded-2xl p-8 shadow-2xl">
          <Outlet />
        </div>
      </div>
    </div>
  );
};
