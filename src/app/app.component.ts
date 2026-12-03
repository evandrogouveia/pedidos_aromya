import { Component } from '@angular/core';
import { Cliente } from './models/cliente.model';
import { PedidoService } from './services/pedido.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  titulo = 'Pedidos Aromya Temperos';

  cliente: Cliente | null = null;

  // WhatsApp do Empório Aromya
  numeroWhatsApp = '5521968405130';
  anoAtual = new Date().getFullYear();

  constructor(private pedidoService: PedidoService) { }

  enviarPedido(): void {
    if (!this.cliente) {
      alert('Informe seus dados para cadastro');
      document.getElementById('formulario-cliente')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
      return;
    }
    if (!this.cliente.razaoSocial) { alert('Informe o nome ou razão social'); return; }
    if (!this.cliente.cpfCnpj) { alert('Informe o CPF ou CNPJ'); return; }
    if (!this.cliente.telefone) { alert('Informe o telefone'); return; }
    if (!this.cliente.nomeContato) { alert('Informe o nome do contato'); return; }
    if (!this.cliente.email) { alert('Informe o e-mail'); return; }
    if (!this.cliente.cep) { alert('Informe o CEP'); return; }
    if (!this.cliente.logradouro) { alert('Informe a rua'); return; }
    if (!this.cliente.numero) { alert('Informe o número'); return; }
    if (!this.cliente.bairro) { alert('Informe o bairro'); return; }
    if (!this.cliente.cidade) { alert('Informe a cidade'); return; }
    if (!this.cliente.estado) { alert('Informe o estado'); return; }

    const itens = this.pedidoService.getItensPedido();

    if (itens.length === 0) {
      alert('Adicione pelo menos um produto ao pedido.');
      return;
    }

    const totalPotes = this.pedidoService.getTotalPotes();

    if (totalPotes < 100) {
      alert(`O pedido mínimo é de 100 unidades. Faltam ${100 - totalPotes} unidades.`);
      return;
    }

    const linhasProdutos = itens.map(item =>
      `• ${item.produto.nome} - ${item.quantidade} unidades - ${this.formatarMoeda(item.subtotal)}`
    );

    const mensagem = [
      '*NOVO PEDIDO - AROMYA TEMPEROS*',
      '-----------------------------------------------------------------------------------------',
      '*DADOS DO CLIENTE*',
      `Nome ou Razão Social: ${this.cliente.razaoSocial}`,
      `CPF ou CNPJ: ${this.cliente.cpfCnpj}`,
      `Contato: ${this.cliente.nomeContato}`,
      `Telefone: ${this.cliente.telefone}`,
      `E-mail: ${this.cliente.email}`,
      `CEP: ${this.cliente.cep}`,
      `Rua: ${this.cliente.logradouro}`,
      `Número: ${this.cliente.numero}`,
      `Complemento: ${this.cliente.complemento}`,
      `Bairro: ${this.cliente.bairro}`,
      `Cidade: ${this.cliente.cidade}`,
      `Estado: ${this.cliente.estado}`,
      `Observações: ${this.cliente.observacoes}`,
      '-----------------------------------------------------------------------------------------',
      '*PRODUTOS DO PEDIDO*',
      ...linhasProdutos,
      '-----------------------------------------------------------------------------------------',
      `Total de unidades: ${totalPotes}`,
      `*VALOR TOTAL: ${this.formatarMoeda(this.pedidoService.getSubtotal())}*`,
      '-----------------------------------------------------------------------------------------',
      this.cliente.observacoes
        ? `Observações: ${this.cliente.observacoes}`
        : '',
      '-----------------------------------------------------------------------------------------',
      'Pedido enviado pelo catálogo online.'
    ].filter(linha => linha !== '').join('\n');

    const url = `https://wa.me/${this.numeroWhatsApp}?text=${encodeURIComponent(mensagem)}`;

    window.open(url, '_blank');
  }

  private formatarMoeda(valor: number): string {
    return valor.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  }

}
