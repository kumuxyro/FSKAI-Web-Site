import React from 'react';

export const Loader: React.FC<{ label?: string }> = ({ label = 'Harmonizing Dojo...' }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] p-8 text-center bg-[#0A0A0B]">
      <div className="relative w-16 h-16 mb-6">
        <div className="absolute inset-0 rounded-full border-2 border-[#C5A059]/20"></div>
        <div className="absolute inset-0 rounded-full border-2 border-t-[#C5A059] animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center text-[#C5A059] font-serif text-lg font-bold">
          武
        </div>
      </div>
      <p className="text-xs uppercase tracking-[0.25em] text-[#A1A1AA] font-mono">{label}</p>
    </div>
  );
};
