import { useAppStore } from '../state/useStore';

export default function Inicio() {
  const empresas = useAppStore((s) => s.empresas);
  const avaliacoes = useAppStore((s) => s.avaliacoes);
  const usuarios = useAppStore((s) => s.usuarios);

  return (
    <div className="space-y-4">
      <header className="flex flex-col gap-2">
        <p className="text-sm uppercase text-slate-500">Painel</p>
        <h1 className="text-3xl font-bold text-slate-900">Início</h1>
        <p className="text-slate-600 max-w-2xl">
          Versão inicial da SPA de análise ergonômica e riscos. Cadastre clientes, gere
          avaliações e registre riscos diretamente no navegador.
        </p>
      </header>
      <div className="grid md:grid-cols-3 gap-4">
        <InfoCard title="Clientes" value={empresas.length} description="Empresas cadastradas" />
        <InfoCard title="Avaliações" value={avaliacoes.length} description="Registros ativos" />
        <InfoCard title="Colaboradores" value={usuarios.length} description="Usuários internos" />
      </div>
      <div className="card p-5">
        <h2 className="text-xl font-semibold text-slate-900">Como testar</h2>
        <ol className="list-decimal list-inside text-slate-700 space-y-2 mt-3">
          <li>Use o menu lateral para abrir Cadastros e crie novos clientes e setores.</li>
          <li>Em Avaliação Ergonômica ou de Riscos, escolha um cliente e gere uma nova avaliação.</li>
          <li>No relatório resumido da avaliação, marque riscos presentes e veja o total atualizar.</li>
        </ol>
      </div>
    </div>
  );
}

function InfoCard({
  title,
  value,
  description
}: {
  title: string;
  value: number | string;
  description: string;
}) {
  return (
    <div className="card p-4">
      <p className="text-sm text-slate-500">{title}</p>
      <p className="text-3xl font-bold text-slate-900">{value}</p>
      <p className="text-sm text-slate-600">{description}</p>
    </div>
  );
}
