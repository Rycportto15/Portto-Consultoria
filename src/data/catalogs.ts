import { nanoid } from 'nanoid/non-secure';
import { Avaliacao, Empresa, RiscoCatalogo, Usuario } from './types';

export const sampleCatalogo: RiscoCatalogo[] = [
  {
    id: 'R1',
    categoria: 'Postura',
    fator: 'Postura sentada prolongada',
    perigo: 'Desconforto lombar e fadiga',
    dominio: 'ergonomico',
    medidas: [
      { id: 'M1', titulo: 'Ajustar altura de cadeira e monitor' },
      { id: 'M2', titulo: 'Pausas ativas a cada 50 minutos' }
    ]
  },
  {
    id: 'R2',
    categoria: 'Ruído',
    fator: 'Níveis elevados de ruído',
    perigo: 'Perda auditiva ocupacional',
    dominio: 'ocupacional',
    medidas: [
      { id: 'M3', titulo: 'Mapa de ruído atualizado' },
      { id: 'M4', titulo: 'Prover EPI com CA válido' }
    ]
  }
];

export const seedEmpresas = (): Empresa[] => [
  {
    id: nanoid(),
    nome: 'Empresa Modelo',
    unidade: 'Matriz',
    cnpj: '00.000.000/0001-00',
    endereco: 'Av. Central, 1000',
    contrato: 'CN-2024-001',
    setores: [
      {
        id: nanoid(),
        nome: 'Operações',
        descricao: 'Linha de produção de montagens',
        turno: 'Comercial',
        funcoes: [
          { id: nanoid(), nome: 'Operador I', cbo: '8621-10' },
          { id: nanoid(), nome: 'Líder de Linha', cbo: '9102-05' }
        ]
      }
    ]
  }
];

export const seedUsuarios = (): Usuario[] => [
  {
    id: nanoid(),
    nome: 'Admin Portto',
    email: 'admin@portto.com',
    status: 'Ativo'
  }
];

export const seedAvaliacoes = (empresas: Empresa[]): Avaliacao[] => {
  const empresa = empresas[0];
  const setor = empresa?.setores[0];
  if (!empresa || !setor) return [];
  return [
    {
      id: nanoid(),
      empresaId: empresa.id,
      setorId: setor.id,
      nome: 'AEP Inicial',
      data: new Date().toISOString().slice(0, 10),
      status: 'Em Andamento',
      dominio: 'ergonomico',
      riscos: sampleCatalogo
        .filter((r) => r.dominio === 'ergonomico')
        .map((r) => ({ riscoId: r.id, presente: false }))
    }
  ];
};
