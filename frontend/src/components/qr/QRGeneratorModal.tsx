import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { QrCode, Download } from 'lucide-react';
import { qrService } from '../../services/qrService';

interface QRGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  equipmentId?: number;
  modelName?: string;
}

export const QRGeneratorModal: React.FC<QRGeneratorModalProps> = ({
  isOpen,
  onClose,
  equipmentId = 1,
  modelName = 'CAT 320 Hydraulic Excavator',
}) => {
  const [qrCodeData, setQrCodeData] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await qrService.generateQR(equipmentId);
      setQrCodeData(res.qrCodeBase64);
    } catch (e) {
      console.error('QR generation error:', e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Equipment QR Code Generator">
      <div className="space-y-6 text-center">
        <div>
          <h4 className="text-base font-bold text-white">{modelName}</h4>
          <p className="text-xs text-cat-textMuted mt-0.5">Asset ID: #{equipmentId}</p>
        </div>

        {qrCodeData ? (
          <div className="p-4 bg-white rounded-xl inline-block shadow-inner mx-auto">
            <img
              src={`data:image/png;base64,${qrCodeData}`}
              alt="Equipment QR Code"
              className="w-48 h-48 mx-auto"
            />
          </div>
        ) : (
          <div className="p-12 bg-cat-black border border-dashed border-cat-border rounded-xl flex flex-col items-center justify-center">
            <QrCode className="w-12 h-12 text-cat-yellow mb-2 opacity-80" />
            <p className="text-xs text-cat-textMuted">Click below to generate ZXing verification code</p>
          </div>
        )}

        <div className="flex space-x-3 justify-center">
          <Button onClick={handleGenerate} disabled={loading}>
            {loading ? 'Generating...' : 'Generate QR Code'}
          </Button>
          {qrCodeData && (
            <Button variant="secondary">
              <Download className="w-4 h-4 mr-1" />
              Download
            </Button>
          )}
        </div>
      </div>
    </Modal>
  );
};
