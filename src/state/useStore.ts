import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { nanoid } from 'nanoid/non-secure';
import { Avaliacao, Domain, Empresa, RiscoAvaliacao, Usuario } from '../data/types';
import { seedAvaliacoes, seedEmpresas, seedUsuarios, sampleCatalogo } from '../data/catalogs';

interface AppState {
  empresas: Empresa[];
  usuarios: Usuario[];
  avaliacoes: Avaliacao[];
  catalogo: typeof sampleCatalogo;
  currentView: string;
  setView: (view: string) => void;
  addEmpresa: (empresa: Omit<Empresa, 'id'>) => void;
  updateEmpresa: (empresa: Empresa) => void;
  removeEmpresa: (id: string) => void;
  addUsuario: (usuario: Omit<Usuario, 'id'>) => void;
  removeUsuario: (id: string) => void;
  addAvaliacao: (params: { empresaId: string; setorId: string; dominio: Domain }) => void;
  toggleRiscoPresenca: (avaliacaoId: string, riscoId: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      empresas: seedEmpresas(),
      usuarios: seedUsuarios(),
      avaliacoes: seedAvaliacoes(seedEmpresas()),
      catalogo: sampleCatalogo,
      currentView: 'inicio',
      setView: (view) => set({ currentView: view }),
      addEmpresa: (empresa) =>
        set((state) => ({ empresas: [...state.empresas, { ...empresa, id: nanoid() }] })),
      updateEmpresa: (empresa) =>
        set((state) => ({ empresas: state.empresas.map((e) => (e.id === empresa.id ? empresa : e)) })),
      removeEmpresa: (id) =>
        set((state) => ({
          empresas: state.empresas.filter((e) => e.id !== id),
          avaliacoes: state.avaliacoes.filter((a) => a.empresaId !== id)
        })),
      addUsuario: (usuario) =>
        set((state) => ({ usuarios: [...state.usuarios, { ...usuario, id: nanoid() }] })),
      removeUsuario: (id) => set((state) => ({ usuarios: state.usuarios.filter((u) => u.id !== id) })),
      addAvaliacao: ({ empresaId, setorId, dominio }) => {
        const riscos: RiscoAvaliacao[] = get()
          .catalogo.filter((c) => c.dominio === dominio)
          .map((c) => ({ riscoId: c.id, presente: false }));
        set((state) => ({
          avaliacoes: [
            ...state.avaliacoes,
            {
              id: nanoid(),
              empresaId,
              setorId,
              nome: `Nova avaliação ${dominio === 'ergonomico' ? 'Ergonômica' : 'Ocupacional'}`,
              data: new Date().toISOString().slice(0, 10),
              status: 'Em Andamento',
              dominio,
              riscos
            }
          ]
        }));
      },
      toggleRiscoPresenca: (avaliacaoId, riscoId) =>
        set((state) => ({
          avaliacoes: state.avaliacoes.map((av) => {
            if (av.id !== avaliacaoId) return av;
            return {
              ...av,
              riscos: av.riscos.map((r) =>
                r.riscoId === riscoId ? { ...r, presente: !r.presente } : r
              )
            };
          })
        }))
    }),
    { name: 'portto-store' }
  )
);
