import React from 'react';
import { useShop } from '../context/ShopContext';
import { CheckCircle, Info, X } from 'lucide-react';

export const NotificationToast = () => {
  const { notifications, removeNotification } = useShop();

  if (notifications.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      {notifications.map((n) => (
        <div
          key={n.id}
          className="pointer-events-auto bg-onyx-900 text-sand-50 border border-gold-500/30 p-4 rounded-xl shadow-2xl flex items-center justify-between gap-3 animate-slide-up backdrop-blur-md"
        >
          <div className="flex items-center gap-3">
            {n.type === 'success' ? (
              <CheckCircle className="w-5 h-5 text-gold-400 shrink-0" />
            ) : (
              <Info className="w-5 h-5 text-sand-200 shrink-0" />
            )}
            <p className="text-sm font-medium text-sand-100">{n.message}</p>
          </div>
          <button
            onClick={() => removeNotification(n.id)}
            className="text-sand-400 hover:text-white transition-colors p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
};
