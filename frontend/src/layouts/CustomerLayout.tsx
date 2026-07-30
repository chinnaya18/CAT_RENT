import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from '../components/common/Sidebar';
import { Navbar } from '../components/common/Navbar';
import { QRScannerModal } from '../components/qr/QRScannerModal';

export const CustomerLayout: React.FC = () => {
  const [isQRScannerOpen, setIsQRScannerOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#141414]">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar onOpenQRScanner={() => setIsQRScannerOpen(true)} />
        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
      <QRScannerModal isOpen={isQRScannerOpen} onClose={() => setIsQRScannerOpen(false)} />
    </div>
  );
};
