import { useState } from 'react';
import { useAppStore } from '../state/useStore';

const metodologias = ['RULA', 'REBA', 'NIOSH', 'OCRA', 'Snook & Ciriello'];

export default function Metodologias() {
  const empresas = useAppStore((s) => s.empresas);
  const [selectedMethod, setSelectedMethod] = useState(metodologias[0]);
  const [empresaId, setEmpresaId] = useState(empresas[0]?.id ?? '');
  const [notas, setNotas] = useState('');

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <p className="text-sm uppercase text-slate-500">Metodologias</p>
        <h1 className="text-3xl font-bold text-slate-900">Aplicar métodos específicos</h1>
        <p className="text-slate-600 max-w-2xl">
          Selecione a metodologia e o cliente para registrar um cálculo rápido. Esta versão inclui
          um bloco de notas para ensaiar o fluxo de trabalho.
        </p>
      </header>

      <div className="card p-5 space-y-4">
        <div className="grid md:grid-cols-3 gap-3">
          <select
            className="border rounded-lg px-3 py-2"
            value={selectedMethod}
            onChange={(e) => setSelectedMethod(e.target.value)}
          >
            {metodologias.map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
          <select
            className="border rounded-lg px-3 py-2"
            value={empresaId}
            onChange={(e) => setEmpresaId(e.target.value)}
          >
            {empresas.map((e) => (
              <option key={e.id} value={e.id}>
                {e.nome}
              </option>
            ))}
          </select>
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <span className="px-2 py-1 rounded-full bg-blue-100 text-blue-800 font-semibold">
              Rascunho
            </span>
            Simule inputs (ângulos, forças, frequências) neste bloco de notas.
          </div>
        </div>
        <textarea
          className="w-full border rounded-lg px-3 py-2 min-h-[200px]"
          placeholder={`Registrar resultados preliminares de ${selectedMethod}`}
          value={notas}
          onChange={(e) => setNotas(e.target.value)}
        />
      </div>
    </div>
  );
}
