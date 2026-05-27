import React, { useState, Suspense } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { Dialog, type DialogType } from '../components/Dialog';
import { useUser } from '../context/UserContext';

export function withHooks<P extends object>(Component: React.ComponentType<P>) {
  return function WrappedComponent(props: any) {
    const { t, i18n } = useTranslation();
    const navigate = useNavigate();
    const params = useParams();
    const location = useLocation();
    const userContext = useUser();

    const [dialog, setDialog] = useState<{
      isOpen: boolean;
      type: DialogType;
      title: string;
      message: string;
      onConfirm?: () => void;
    }>({
      isOpen: false,
      type: 'info',
      title: '',
      message: '',
    });

    const showDialog = (type: DialogType, title: string, message: string, onConfirm?: () => void) => {
      setDialog({ isOpen: true, type, title, message, onConfirm });
    };

    const closeDialog = () => setDialog(prev => ({ ...prev, isOpen: false }));

    return (
      <Suspense fallback={null}>
        <Component
          {...(props as P)}
          t={t}
          i18n={i18n}
          navigate={navigate}
          params={params}
          location={location}
          showDialog={showDialog}
          userContext={userContext}
        />
        <Dialog 
          {...dialog} 
          onClose={closeDialog} 
          onConfirm={dialog.onConfirm}
        />
      </Suspense>
    );
  };
}

export interface WithHooksProps {
  t: (key: string, options?: any) => string;
  i18n: any;
  navigate: ReturnType<typeof useNavigate>;
  params: ReturnType<typeof useParams>;
  location: ReturnType<typeof useLocation>;
  showDialog: (type: DialogType, title: string, message: string, onConfirm?: () => void) => void;
  userContext: ReturnType<typeof useUser>;
}
