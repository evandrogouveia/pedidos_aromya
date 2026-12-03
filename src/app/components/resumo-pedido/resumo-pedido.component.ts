import { Component, EventEmitter, Output } from '@angular/core';
import { PedidoService } from 'src/app/services/pedido.service';

@Component({
  selector: 'app-resumo-pedido',
  templateUrl: './resumo-pedido.component.html',
  styleUrls: ['./resumo-pedido.component.scss']
})
export class ResumoPedidoComponent {

  @Output() finalizarPedido = new EventEmitter<void>();


  pedido$ = this.pedidoService.pedido$;

  // Configurações comerciais
  pedidoMinimo = 100;

  constructor(
    public pedidoService: PedidoService
  ) { }

  get totalPotes(): number {
    return this.pedidoService.getTotalPotes();
  }

  get totalItens(): number {
    return this.pedidoService.getTotalItens();
  }

  get totalCaixas(): number {
    return this.pedidoService.getTotalCaixas();
  }

  get subtotal(): number {
    return this.pedidoService.getSubtotal();
  }

  get progresso(): number {
    return Math.min(
      100,
      (this.totalPotes / this.pedidoMinimo) * 100
    );
  }

  get faltaPedidoMinimo(): number {
    return Math.max(
      0,
      this.pedidoMinimo - this.totalPotes
    );
  }

  removerProduto(produtoId: number): void {
    this.pedidoService.removerProduto(produtoId);
  }

  limparPedido(): void {
    this.pedidoService.limparPedido();
  }

  formatarMoeda(valor: number): string {
    return valor.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  }

}
