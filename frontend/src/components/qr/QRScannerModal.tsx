import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { Input } from '../common/Input';
import { Camera, CheckCircle2 } from 'lucide-react';
import { qrService } from '../../services/qrService';

interface QRScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const QRScannerModal: React.FC<QRScannerModalProps> = ({ isOpen, onClose }) => {
  const [scanCode, setScanCode] = useState('');
  const [verificationResult, setVerificationResult] = useState<any | null>(null);

  const handleVerify = async () => {
    if (!scanCode) return;
    try {
      const res = await qrService.verifyQR(scanCode, 1);
      setVerificationResult(res);
    } catch (e) {
      console.error('QR verification failed', e);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Asset QR Scanner Placeholder">
      <div className="space-y-6">
        <div className="h-48 bg-cat-black border border-cat-border rounded-xl flex flex-col items-center justify-center relative overflow-hidden">
          <div className="w-40 h-40 border-2 border-cat-yellow border-dashed rounded-lg animate-pulse flex items-center justify-center">
            <Camera className="w-8 h-8 text-cat-yellow opacity-70" />
          </div>
          <span className="text-xs text-cat-textMuted mt-3">Camera Viewfinder Placeholder</span>
        </div>

        <div className="space-y-3">
          <Input
            label="Simulate Scanned Code String"
            placeholder="e.g. CAT-QR-A9F8B2C4"
            value={scanCode}
            onChange={(e) => setScanCode(e.target.value)}
          />
          <Button onClick={handleVerify} className="w-full">
            Verify QR Verification Code
          </Button>
        </div>

        {verificationResult && (
          <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-lg flex items-center space-x-3 text-emerald-400">
            <CheckCircle2 className="w-6 h-6 flex-shrink-0" />
            <div className="text-xs">
              <p className="font-bold">QR Verified Successfully!</p>
              <p className="text-gray-300 font-mono mt-0.5">Code: {verificationResult.verificationCode}</p>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};
