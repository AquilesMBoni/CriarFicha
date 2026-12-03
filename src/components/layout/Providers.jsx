'use client';

import { IdiomaProvider } from '@/context/IdiomaContext';
import { ToastProvider } from '@/context/ToastContext';
import { FichaProvider } from '@/context/FichaContext';
import { InterfaceProvider } from '@/context/InterfaceContext';
import { CartasSumoProvider } from '@/context/CartasSumoContext';

export default function Providers({ children }) {
    return (
        <IdiomaProvider>
            <ToastProvider>
                <FichaProvider>
                    <InterfaceProvider>
                        <CartasSumoProvider>{children}</CartasSumoProvider>
                    </InterfaceProvider>
                </FichaProvider>
            </ToastProvider>
        </IdiomaProvider>
    );
}
