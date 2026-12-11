import { Component, OnInit } from '@angular/core';
import { Produto } from 'src/app/models/produto.model';
import { PedidoService } from 'src/app/services/pedido.service';

@Component({
  selector: 'app-catalogo',
  templateUrl: './catalogo.component.html',
  styleUrls: ['./catalogo.component.scss']
})
export class CatalogoComponent implements OnInit {

  produtos: Produto[] = [];

  busca = '';

  constructor(
    private pedidoService: PedidoService
  ) { }

  ngOnInit(): void {
    this.pedidoService.getProdutos().subscribe({
      next: (produtos) => {
        this.produtos = produtos;
        console.log(produtos)
      },
      error: (erro) => {
        console.error('Erro ao carregar produtos:', erro);
        alert('Não foi possível carregar os produtos.');
      }
    });
  }

  // Filtra os produtos pelo nome
  get produtosFiltrados(): Produto[] {

    const termo = this.busca
      .trim()
      .toLowerCase();

    return this.produtos.filter(produto =>
      produto.nome.toLowerCase().includes(termo)
    );
  }

  // Consulta a quantidade selecionada
  getQuantidade(produtoId: number): number {

    const item = this.pedidoService
      .getItensPedido()
      .find(item => item.produto.id === produtoId);

    return item ? item.quantidade : 0;
  }

  // Adiciona uma unidade
  adicionar(produto: Produto): void {
    this.pedidoService.adicionarProduto(produto);
  }

  // Diminui uma unidade
  diminuir(produto: Produto): void {
    this.pedidoService.diminuirProduto(produto.id);
  }

  // Atualiza quantidade digitada
  alterarQuantidade(
    produto: Produto,
    event: Event
  ): void {

    const input = event.target as HTMLInputElement;

    const quantidade = Number(input.value);

    this.pedidoService.definirQuantidade(
      produto,
      quantidade
    );
  }

  // Formatação de valores
  formatarMoeda(valor: number): string {

    return valor.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  }

  // Esconde imagem quando ainda não existe
  imagemIndisponivel(event: Event): void {

    const imagem = event.target as HTMLImageElement;

    imagem.style.display = 'none';
  }

}
