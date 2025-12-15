import { useMemo, useState } from 'react';
import { nanoid } from 'nanoid/non-secure';
import { useAppStore } from '../state/useStore';
import { Empresa, Setor, Usuario } from '../data/types';

export default function Cadastros() {
  const empresas = useAppStore((s) => s.empresas);
  const usuarios = useAppStore((s) => s.usuarios);
  const addEmpresa = useAppStore((s) => s.addEmpresa);
  const updateEmpresa = useAppStore((s) => s.updateEmpresa);
  const removeEmpresa = useAppStore((s) => s.removeEmpresa);
  const addUsuario = useAppStore((s) => s.addUsuario);
  const removeUsuario = useAppStore((s) => s.removeUsuario);

  const [editing, setEditing] = useState<Empresa | null>(null);
  const [newUser, setNewUser] = useState<Omit<Usuario, 'id'>>({
    nome: '',
    email: '',
    status: 'Ativo'
  });

  const handleSaveEmpresa = (empresa: Empresa) => {
    if (editing) {
      updateEmpresa(empresa);
    } else {
      const { id: _omit, ...payload } = empresa;
      addEmpresa(payload);
    }
    setEditing(null);
  };

  const emptyEmpresa = useMemo<Empresa>(
    () => ({
      id: nanoid(),
      nome: '',
      unidade: '',
      cnpj: '',
      endereco: '',
      contrato: '',
      setores: []
    }),
    []
  );

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <p className="text-sm uppercase text-slate-500">Cadastro</p>
        <h1 className="text-3xl font-bold text-slate-900">Clientes e Colaboradores</h1>
      </header>

      <section className="card p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-900">Clientes</h2>
          <button className="button-primary" onClick={() => setEditing(emptyEmpresa)}>Novo cliente</button>
        </div>
        <div className="grid md:grid-cols-2 gap-3">
          {empresas.map((empresa) => (
            <div key={empresa.id} className="border border-slate-200 rounded-lg p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-lg font-semibold text-slate-900">{empresa.nome}</p>
                  <p className="text-sm text-slate-600">{empresa.unidade}</p>
                  <p className="text-sm text-slate-500 mt-2">
                    {empresa.setores.length} setores / {empresa.setores.reduce((acc, s) => acc + s.funcoes.length, 0)}{' '}
                    funções
                  </p>
                </div>
                <div className="space-x-2">
                  <button className="button-secondary" onClick={() => setEditing(empresa)}>Editar</button>
                  <button
                    className="text-red-600 font-semibold"
                    onClick={() => removeEmpresa(empresa.id)}
                  >
                    Excluir
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="card p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-900">Colaboradores</h2>
          <button
            className="button-primary"
            onClick={() => {
              if (!newUser.nome || !newUser.email) return;
              addUsuario(newUser);
              setNewUser({ nome: '', email: '', status: 'Ativo' });
            }}
          >
            Novo colaborador
          </button>
        </div>
        <div className="grid md:grid-cols-3 gap-3">
          {usuarios.map((u) => (
            <div key={u.id} className="border border-slate-200 rounded-lg p-4">
              <p className="font-semibold text-slate-900">{u.nome}</p>
              <p className="text-sm text-slate-600">{u.email}</p>
              <p className="text-xs font-semibold text-emerald-700 mt-2">{u.status}</p>
              <button className="text-red-600 font-semibold text-sm mt-3" onClick={() => removeUsuario(u.id)}>
                Remover
              </button>
            </div>
          ))}
        </div>
        <div className="grid md:grid-cols-3 gap-3">
          <input
            className="border rounded-lg px-3 py-2"
            placeholder="Nome"
            value={newUser.nome}
            onChange={(e) => setNewUser((n) => ({ ...n, nome: e.target.value }))}
          />
          <input
            className="border rounded-lg px-3 py-2"
            placeholder="E-mail"
            value={newUser.email}
            onChange={(e) => setNewUser((n) => ({ ...n, email: e.target.value }))}
          />
          <select
            className="border rounded-lg px-3 py-2"
            value={newUser.status}
            onChange={(e) => setNewUser((n) => ({ ...n, status: e.target.value as Usuario['status'] }))}
          >
            <option value="Ativo">Ativo</option>
            <option value="Pendente">Pendente</option>
          </select>
        </div>
      </section>

      {editing && (
        <EmpresaModal
          empresa={editing}
          onClose={() => setEditing(null)}
          onSave={handleSaveEmpresa}
        />
      )}
    </div>
  );
}

function EmpresaModal({
  empresa,
  onClose,
  onSave
}: {
  empresa: Empresa;
  onClose: () => void;
  onSave: (empresa: Empresa) => void;
}) {
  const [draft, setDraft] = useState<Empresa>({ ...empresa });

  const addSetor = () =>
    setDraft((d) => ({
      ...d,
      setores: [...d.setores, { id: nanoid(), nome: 'Novo setor', funcoes: [] } as Setor]
    }));

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-3xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold">Cadastro de cliente</h3>
          <button onClick={onClose} className="text-slate-500">Fechar</button>
        </div>
        <div className="grid md:grid-cols-2 gap-3">
          <input
            className="border rounded-lg px-3 py-2"
            placeholder="Nome"
            value={draft.nome}
            onChange={(e) => setDraft({ ...draft, nome: e.target.value })}
          />
          <input
            className="border rounded-lg px-3 py-2"
            placeholder="Unidade"
            value={draft.unidade}
            onChange={(e) => setDraft({ ...draft, unidade: e.target.value })}
          />
          <input
            className="border rounded-lg px-3 py-2"
            placeholder="CNPJ"
            value={draft.cnpj}
            onChange={(e) => setDraft({ ...draft, cnpj: e.target.value })}
          />
          <input
            className="border rounded-lg px-3 py-2"
            placeholder="Contrato"
            value={draft.contrato}
            onChange={(e) => setDraft({ ...draft, contrato: e.target.value })}
          />
          <input
            className="md:col-span-2 border rounded-lg px-3 py-2"
            placeholder="Endereço"
            value={draft.endereco}
            onChange={(e) => setDraft({ ...draft, endereco: e.target.value })}
          />
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold text-slate-800">Setores</h4>
            <button className="button-secondary" onClick={addSetor}>Adicionar setor</button>
          </div>
          <div className="space-y-3">
            {draft.setores.map((setor, idx) => (
              <div key={setor.id} className="border rounded-lg p-3 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <input
                    className="flex-1 border rounded-lg px-3 py-2"
                    value={setor.nome}
                    onChange={(e) => {
                      const setores = [...draft.setores];
                      setores[idx] = { ...setor, nome: e.target.value };
                      setDraft({ ...draft, setores });
                    }}
                  />
                  <button
                    className="text-red-600 font-semibold"
                    onClick={() => setDraft({ ...draft, setores: draft.setores.filter((s) => s.id !== setor.id) })}
                  >
                    Excluir
                  </button>
                </div>
                <textarea
                  className="w-full border rounded-lg px-3 py-2"
                  placeholder="Descrição"
                  value={setor.descricao ?? ''}
                  onChange={(e) => {
                    const setores = [...draft.setores];
                    setores[idx] = { ...setor, descricao: e.target.value };
                    setDraft({ ...draft, setores });
                  }}
                />
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-slate-700">Funções</p>
                  <div className="flex flex-wrap gap-2">
                    {setor.funcoes.map((f) => (
                      <span key={f.id} className="px-3 py-1 rounded-full bg-slate-100 text-sm">
                        {f.nome}
                      </span>
                    ))}
                    <button
                      className="button-secondary"
                      onClick={() => {
                        const nome = prompt('Nome da função');
                        if (!nome) return;
                        const setores = [...draft.setores];
                        setores[idx] = {
                          ...setor,
                          funcoes: [...setor.funcoes, { id: nanoid(), nome }]
                        };
                        setDraft({ ...draft, setores });
                      }}
                    >
                      Nova função
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <button className="button-secondary" onClick={onClose}>
            Cancelar
          </button>
          <button className="button-primary" onClick={() => onSave(draft)}>
            Salvar
          </button>
        </div>
      </div>
    </div>
  );
}
