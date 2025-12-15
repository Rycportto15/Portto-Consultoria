export type Domain = 'ergonomico' | 'ocupacional';

export interface Funcao {
  id: string;
  nome: string;
  descricao?: string;
  cbo?: string;
}

export interface Setor {
  id: string;
  nome: string;
  descricao?: string;
  turno?: string;
  funcoes: Funcao[];
}

export interface Empresa {
  id: string;
  nome: string;
  unidade?: string;
  cnpj?: string;
  endereco?: string;
  contrato?: string;
  setores: Setor[];
}

export interface Usuario {
  id: string;
  nome: string;
  email: string;
  status: 'Ativo' | 'Pendente';
}

export interface ControleMedida {
  id: string;
  titulo: string;
  implementada?: boolean;
  naoAplicavel?: boolean;
}

export interface RiscoCatalogo {
  id: string;
  categoria: string;
  fator: string;
  perigo: string;
  dominio: Domain;
  medidas: ControleMedida[];
}

export interface RiscoAvaliacao {
  riscoId: string;
  presente: boolean;
  probabilidade?: number;
  impacto?: number;
  controle?: number;
  fonte?: string;
  exposicao?: string;
  medidasSelecionadas?: string[];
}

export interface Avaliacao {
  id: string;
  empresaId: string;
  setorId: string;
  nome: string;
  data: string;
  status: 'Em Andamento' | 'Concluído';
  dominio: Domain;
  riscos: RiscoAvaliacao[];
  resumo?: string;
}
