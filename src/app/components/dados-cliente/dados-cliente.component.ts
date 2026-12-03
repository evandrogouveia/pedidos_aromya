import { HttpClient } from '@angular/common/http';
import { Component, EventEmitter, Output } from '@angular/core';
import { Cliente } from 'src/app/models/cliente.model';

@Component({
  selector: 'app-dados-cliente',
  templateUrl: './dados-cliente.component.html',
  styleUrls: ['./dados-cliente.component.scss']
})
export class DadosClienteComponent {

  @Output() clienteChange = new EventEmitter<Cliente>();

  cliente: Cliente = {
    razaoSocial: '',
    cpfCnpj: '',
    inscricaoEstadual: '',
    nomeContato: '',
    telefone: '',
    email: '',
    cep: '',
    logradouro: '',
    numero: '',
    complemento: '',
    bairro: '',
    cidade: '',
    estado: '',
    observacoes: '',
  };

  buscandoCep = false;

  constructor(private http: HttpClient) { }

  atualizarDados(): void {
    this.clienteChange.emit({ ...this.cliente });
  }

  buscarCep(): void {
    const cep = (this.cliente.cep || '').replace(/\D/g, '');

    if (cep.length !== 8) {
      return;
    }

    this.buscandoCep = true;

    this.http.get<any>(`https://viacep.com.br/ws/${cep}/json/`)
      .subscribe({
        next: (dados) => {
          if (dados.erro) {
            alert('CEP não encontrado.');
            this.buscandoCep = false;
            return;
          }

          this.cliente = {
            ...this.cliente,
            logradouro: dados.logradouro || '',
            bairro: dados.bairro || '',
            cidade: dados.localidade || '',
            estado: dados.uf || ''
          };

          this.atualizarDados();
          this.buscandoCep = false;
        },
        error: () => {
          alert('Não foi possível consultar o CEP. Tente novamente.');
          this.buscandoCep = false;
        }
      });
  }
  
}
