import { Injectable } from '@angular/core';
import { Produto } from '../models/produto.model';
import { BehaviorSubject, Observable } from 'rxjs';
import { ItemPedido } from '../models/item-pedido.model';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class PedidoService {


  private apiUrl = 'https://api-pedidos-aromya.vercel.app/api/produtos';

  
  // Quantidade de potes por caixa
  readonly potesPorCaixa = 24;

  // Produtos disponíveis no catálogo
  private produtos: Produto[] = [];

  // Estado do pedido
  private pedidoSubject = new BehaviorSubject<ItemPedido[]>([]);

  // Observable para os componentes
  pedido$ = this.pedidoSubject.asObservable();

 constructor(private http: HttpClient) { 

 }

  // Retorna os produtos ativos
  getProdutos(): Observable<Produto[]>  {
    return this.http.get<Produto[]>(`${this.apiUrl}/listar`);
  }

  // Retorna os itens atuais do pedido
  getItensPedido(): ItemPedido[] {
    return this.pedidoSubject.value;
  }

  // Adiciona quantidade ao produto
  adicionarProduto(produto: Produto): void {

    const pedido = [...this.pedidoSubject.value];

    const item = pedido.find(
      p => p.produto.id === produto.id
    );

    if (item) {
      item.quantidade++;
      item.subtotal = item.quantidade * item.produto.preco;
    } else {
      pedido.push({
        produto: produto,
        quantidade: 1,
        subtotal: produto.preco
      });
    }

    this.atualizarPedido(pedido);
  }

  // Diminui quantidade do produto
  diminuirProduto(produtoId: number): void {

    const pedido = [...this.pedidoSubject.value];

    const item = pedido.find(
      p => p.produto.id === produtoId
    );

    if (!item) return;

    item.quantidade--;

    if (item.quantidade <= 0) {
      const index = pedido.findIndex(
        p => p.produto.id === produtoId
      );

      pedido.splice(index, 1);
    } else {
      item.subtotal = item.quantidade * item.produto.preco;
    }

    this.atualizarPedido(pedido);
  }

  // Define uma quantidade específica
  definirQuantidade(produto: Produto, quantidade: number): void {

    quantidade = Math.max(0, Math.floor(quantidade || 0));

    const pedido = [...this.pedidoSubject.value];

    const index = pedido.findIndex(
      p => p.produto.id === produto.id
    );

    if (quantidade === 0) {

      if (index !== -1) {
        pedido.splice(index, 1);
      }

    } else {

      const item: ItemPedido = {
        produto: produto,
        quantidade: quantidade,
        subtotal: quantidade * produto.preco
      };

      if (index !== -1) {
        pedido[index] = item;
      } else {
        pedido.push(item);
      }
    }

    this.atualizarPedido(pedido);
  }

  // Remove um produto do pedido
  removerProduto(produtoId: number): void {

    const pedido = this.pedidoSubject.value.filter(
      p => p.produto.id !== produtoId
    );

    this.atualizarPedido(pedido);
  }

  // Limpa todo o pedido
  limparPedido(): void {
    this.atualizarPedido([]);
  }

  // Atualiza o estado do pedido
  private atualizarPedido(pedido: ItemPedido[]): void {
    this.pedidoSubject.next(pedido);
  }

  // Quantidade total de potes
  getTotalPotes(): number {

    return this.pedidoSubject.value.reduce(
      (total, item) => total + item.quantidade,
      0
    );
  }

  // Quantidade de produtos diferentes
  getTotalItens(): number {
    return this.pedidoSubject.value.length;
  }

  // Quantidade estimada de caixas
  getTotalCaixas(): number {

    return Math.ceil(
      this.getTotalPotes() / this.potesPorCaixa
    );
  }

  // Valor total do pedido
  getSubtotal(): number {

    return this.pedidoSubject.value.reduce(
      (total, item) => total + item.subtotal,
      0
    );
  }

}
