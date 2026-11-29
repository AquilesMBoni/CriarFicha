'use client';

import { ToastProvider } from '@/context/ToastContext';
import { FichaProvider } from '@/context/FichaContext';
import { InterfaceProvider } from '@/context/InterfaceContext';

export default function Providers({ children }) {
    return (
        <ToastProvider>
            <FichaProvider>
                <InterfaceProvider>{children}</InterfaceProvider>
            </FichaProvider>
        </ToastProvider>
    );
}
