import CriarFicha from '@/components/criar/CriarFicha';
import { ViagemEspacialProvider } from '@/components/criar/ViagemEspacial';

export const metadata = { title: 'Criar Ficha' };

export default function CriarFichasPage() {
    return (
        <ViagemEspacialProvider>
            <CriarFicha />
        </ViagemEspacialProvider>
    );
}
