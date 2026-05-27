/**
 * @file components/Dialog.tsx
 * @description A reusable, highly stylized modal component for various types of user interactions.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): This component is solely responsible for 
 *   rendering the visual structure and managing the close/confirm actions of a dialog.
 * - Open/Closed Principle (OCP): The 'type' prop (info, success, error, confirm) 
 *   allows it to be extended for new behaviors without changing its core structure.
 * 
 * CLEAN CODE:
 * - Declarative UI: Uses a clear mapping of icons and styles based on the 'type' prop.
 * - Internationalization: Leverages useTranslation for all user-facing labels (Got it, Cancel, Confirm).
 */

import React from 'react';
import { X, AlertCircle, CheckCircle, Info, HelpCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export type DialogType = 'info' | 'success' | 'error' | 'confirm';

interface DialogProps {
  isOpen: boolean;
  type: DialogType;
  title: string;
  message: string;
  onClose: () => void;
  onConfirm?: () => void;
}

export const Dialog: React.FC<DialogProps> = ({ 
  isOpen, type, title, message, onClose, onConfirm 
}) => {
  const { t } = useTranslation();

  if (!isOpen) return null;

  // --- RENDERING HELPERS ---
  const getIcon = () => {
    switch (type) {
      case 'success': return <CheckCircle className="text-green-500" size={48} />;
      case 'error': return <AlertCircle className="text-red-500" size={48} />;
      case 'confirm': return <HelpCircle className="text-orange-500" size={48} />;
      default: return <Info className="text-blue-500" size={48} />;
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="w-full max-w-md glass shadow-metro-xl border-t-2 border-[var(--primary)] overflow-hidden scale-in-center animate-in zoom-in-95 duration-200">
        <div className="p-8">
          <div className="flex justify-between items-start mb-6">
            <div className="p-3 bg-white/5 rounded-2xl">
              {getIcon()}
            </div>
            <button onClick={onClose} className="text-[var(--text-secondary)] hover:text-white transition-colors">
              <X size={24} />
            </button>
          </div>
          
          <h3 className="text-2xl font-black italic tracking-tighter uppercase mb-4 gradient-text">
            {title}
          </h3>
          <p className="text-[var(--text-secondary)] font-sans leading-relaxed mb-8">
            {message}
          </p>

          <div className="flex gap-4">
            {type === 'confirm' ? (
              <>
                <button 
                  onClick={onClose}
                  className="flex-1 px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest border border-[var(--border-color)] hover:bg-white/5 transition-colors"
                >
                  {t('common.cancel')}
                </button>
                <button 
                  onClick={() => { onConfirm?.(); onClose(); }}
                  className="flex-1 px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest bg-[var(--primary)] text-white hover:brightness-110 transition-all shadow-lg"
                >
                  {t('common.confirm')}
                </button>
              </>
            ) : (
              <button 
                onClick={onClose}
                className="w-full px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest bg-[var(--text-primary)] text-[var(--bg-color)] hover:brightness-110 transition-all"
              >
                {t('common.understood')}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
