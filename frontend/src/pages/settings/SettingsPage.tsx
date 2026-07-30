import React from 'react';

export const SettingsPage: React.FC = () => {
  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-black text-white">Platform Settings</h1>
        <p className="text-xs text-cat-textMuted mt-1">Configure telemetry refresh rates and API configurations</p>
      </div>

      <div className="bg-cat-cardBg border border-cat-border rounded-xl p-6 space-y-4 text-xs text-gray-300">
        <h3 className="font-bold text-white text-sm border-b border-cat-border pb-2">Telemetry Configuration</h3>
        <p>GPS Update Interval: Every 15 seconds</p>
        <p>Gemini AI Model: gemini-1.5-flash</p>
      </div>
    </div>
  );
};
