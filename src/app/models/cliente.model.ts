export interface Cliente {
  razaoSocial: string;
  cpfCnpj: string;
  inscricaoEstadual?: string;
  nomeContato: string;
  telefone: string;
  email?: string;
  cep?: string;
  logradouro?: string;
  numero?:  string;
  complemento?: string;
  bairro?: string;
  cidade?: string;
  estado?: string;
  observacoes?: string;
}