export interface Produto {
  id: number;
  codigo: string;
  nome: string;
  descricao: string;
  ativo: boolean;
  preco: number;
  qtd_gramas: number;
  imagem?: string;
}