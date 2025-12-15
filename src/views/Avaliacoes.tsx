import { useMemo, useState } from 'react';
import { useAppStore } from '../state/useStore';
import { Avaliacao, Domain, Empresa } from '../data/types';

export default function Avaliacoes({ dominio }: { dominio: Domain }) {
  const empresas = useAppStore((s) => s.empresas);
  const avaliacoes = useAppStore((s) => s.avaliacoes.filter((a) => a.dominio === dominio));
  const addAvaliacao = useAppStore((s) => s.addAvaliacao);
  const toggleRiscoPresenca = useAppStore((s) => s.toggleRiscoPresenca);
  const [selected, setSelected] = useState<Empresa | null>(null);

  const avaliacaoEmpresa = useMemo(
    () => avaliacoes.filter((a) => a.empresaId === selected?.id),
    [avaliacoes, selected]
  );

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <p className="text-sm uppercase text-slate-500">Avaliações</p>
        <h1 className="text-3xl font-bold text-slate-900">
          {dominio === 'ergonomico' ? 'Avaliação Ergonômica' : 'Avaliação de Riscos Ocupacionais'}
        </h1>
      </header>

      {!selected && (
        <div className="grid md:grid-cols-2 gap-4">
          {empresas.map((empresa) => (
            <button
              key={empresa.id}
              className="card p-4 text-left hover:shadow-md transition-shadow"
              onClick={() => setSelected(empresa)}
            >
              <p className="text-lg font-semibold text-slate-900">{empresa.nome}</p>
              <p className="text-sm text-slate-600">{empresa.setores.length} setores</p>
              <p className="text-xs text-slate-500 mt-2">Clique para abrir avaliações</p>
            </button>
          ))}
        </div>
      )}

      {selected && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Cliente selecionado</p>
              <h2 className="text-2xl font-semibold text-slate-900">{selected.nome}</h2>
            </div>
            <div className="space-x-2">
              <button className="button-secondary" onClick={() => setSelected(null)}>
                Trocar cliente
              </button>
              <NovaAvaliacaoButton empresa={selected} dominio={dominio} onCreate={addAvaliacao} />
            </div>
          </div>

          <div className="grid gap-3">
            {avaliacaoEmpresa.map((avaliacao) => (
              <div key={avaliacao.id} className="card p-4 space-y-2">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-lg font-semibold text-slate-900">{avaliacao.nome}</p>
                    <p className="text-sm text-slate-600">Data {avaliacao.data}</p>
                    <p className="text-xs text-slate-500">Status {avaliacao.status}</p>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">
                    {avaliacao.dominio === 'ergonomico' ? 'Ergonômica' : 'Ocupacional'}
                  </span>
                </div>
                <RiscoResumo avaliacao={avaliacao} onToggle={toggleRiscoPresenca} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function NovaAvaliacaoButton({
  empresa,
  dominio,
  onCreate
}: {
  empresa: Empresa;
  dominio: Domain;
  onCreate: (params: { empresaId: string; setorId: string; dominio: Domain }) => void;
}) {
  const [setorId, setSetorId] = useState('');
  const disabled = !setorId;
  return (
    <div className="flex items-center gap-2">
      <select
        className="border rounded-lg px-3 py-2"
        value={setorId}
        onChange={(e) => setSetorId(e.target.value)}
      >
        <option value="">Selecione um setor</option>
        {empresa.setores.map((setor) => (
          <option key={setor.id} value={setor.id}>
            {setor.nome}
          </option>
        ))}
      </select>
      <button
        className={`button-primary ${disabled ? 'opacity-60 cursor-not-allowed' : ''}`}
        disabled={disabled}
        onClick={() => {
          if (!setorId) return;
          onCreate({ empresaId: empresa.id, setorId, dominio });
          setSetorId('');
        }}
      >
        Nova avaliação
      </button>
    </div>
  );
}

function RiscoResumo({
  avaliacao,
  onToggle
}: {
  avaliacao: Avaliacao;
  onToggle: (avaliacaoId: string, riscoId: string) => void;
}) {
  return (
    <div className="space-y-2">
      <p className="text-sm text-slate-600">Riscos identificados</p>
      <div className="grid md:grid-cols-2 gap-2">
        {avaliacao.riscos.map((r) => (
          <label
            key={r.riscoId}
            className="flex items-center justify-between border rounded-lg px-3 py-2 text-sm"
          >
            <span>Risco {r.riscoId}</span>
            <input
              type="checkbox"
              checked={r.presente}
              onChange={() => onToggle(avaliacao.id, r.riscoId)}
            />
          </label>
        ))}
      </div>
      <p className="text-sm font-semibold text-slate-800">
        Total presentes: {avaliacao.riscos.filter((r) => r.presente).length}
      </p>
    </div>
  );
}
