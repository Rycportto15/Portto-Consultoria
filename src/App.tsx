import { useMemo } from 'react';
import { useAppStore } from './state/useStore';
import Sidebar from './components/Sidebar';
import Inicio from './views/Inicio';
import Cadastros from './views/Cadastros';
import Avaliacoes from './views/Avaliacoes';
import Metodologias from './views/Metodologias';

const viewMap: Record<string, JSX.Element> = {
  inicio: <Inicio />,
  cadastros: <Cadastros />,
  ergonomico: <Avaliacoes dominio="ergonomico" />,
  ocupacional: <Avaliacoes dominio="ocupacional" />,
  metodologias: <Metodologias />
};

export default function App() {
  const view = useAppStore((s) => s.currentView);
  const content = useMemo(() => viewMap[view] ?? <Inicio />, [view]);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <main className="flex-1 p-6 lg:p-10 overflow-y-auto">
        <div className="max-w-6xl mx-auto space-y-6">
          {content}
        </div>
      </main>
    </div>
  );
}
