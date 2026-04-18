import React from 'react';
import { Toaster, toast } from 'sonner';

export { toast };

export const ToastProvider = () => (
  <Toaster
    position="bottom-right"
    gutter={8}
    richColors
    toastOptions={{
      classNames: {
        success: 'bg-green-50 border border-green-200',
        error: 'bg-red-50 border border-red-200',
        warning: 'bg-yellow-50 border border-yellow-200',
        info: 'bg-blue-50 border border-blue-200',
      },
    }}
  />
);