'use client';

import { ToastProvider } from '@/context/ToastContext';
import { FichaProvider } from '@/context/FichaContext';
import { InterfaceProvider } from '@/context/InterfaceContext';
import { CartasSumoProvider } from '@/context/CartasSumoContext';

export default function Providers({ children }) {
    return (
        <ToastProvider>
            <FichaProvider>
                <InterfaceProvider>
                    <CartasSumoProvider>{children}</CartasSumoProvider>
                </InterfaceProvider>
            </FichaProvider>
        </ToastProvider>
    );
}
