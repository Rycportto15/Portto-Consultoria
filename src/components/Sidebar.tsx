import { useAppStore } from '../state/useStore';

const links = [
  { id: 'inicio', label: 'Início' },
  { id: 'cadastros', label: 'Cadastros' },
  { id: 'ergonomico', label: 'Avaliação Ergonômica' },
  { id: 'ocupacional', label: 'Avaliação de Riscos' },
  { id: 'metodologias', label: 'Metodologias' }
];

export default function Sidebar() {
  const { currentView, setView } = useAppStore((s) => ({
    currentView: s.currentView,
    setView: s.setView
  }));

  return (
    <aside className="w-72 bg-white border-r border-slate-200 hidden md:flex flex-col">
      <div className="p-6 border-b border-slate-100">
        <div className="text-xl font-bold text-blue-700">PorttoErgo</div>
        <p className="text-sm text-slate-500">Gestão de AEP e riscos</p>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {links.map((link) => (
          <button
            key={link.id}
            onClick={() => setView(link.id)}
            className={`w-full text-left px-4 py-2 rounded-lg font-semibold transition-colors ${
              currentView === link.id
                ? 'bg-blue-100 text-blue-800'
                : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            {link.label}
          </button>
        ))}
      </nav>
      <div className="p-4 border-t border-slate-100 text-sm text-slate-600">
        <div className="font-semibold">Admin Portto</div>
        <div>admin@portto.com</div>
        <button className="mt-2 text-blue-700 font-semibold">Sair</button>
      </div>
    </aside>
  );
}
