'use client';

import { useEffect } from 'react';

interface ToastProps {
  message: string;
  type: 'success' | 'error';
  onClose: () => void;
}

export default function Toast({ message, type, onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 5000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed top-4 right-4 z-50 animate-slide-in">
      <div
        className={`rounded-xl shadow-2xl p-4 pr-12 max-w-md ${
          type === 'error'
            ? 'bg-[#FF006E] text-white'
            : 'bg-[#8338EC] text-white'
        }`}
      >
        <div className="flex items-start gap-3">
          <span className="text-2xl">
            {type === 'error' ? '⚠️' : '✅'}
          </span>
          <p className="font-medium">{message}</p>
        </div>
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-white hover:opacity-75 transition-opacity"
          aria-label="Close"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
