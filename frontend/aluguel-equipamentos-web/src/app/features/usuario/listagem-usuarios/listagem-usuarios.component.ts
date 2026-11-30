import { Component, OnInit } from '@angular/core';
import { UsuarioService } from '../service/usuario.service';
import { UsuarioResponse } from '../../../core/models/usuario-response';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-listagem-usuarios',
  imports: [RouterLink,DatePipe],
  templateUrl: './listagem-usuarios.component.html',
  styleUrl: './listagem-usuarios.component.scss',
})
export class ListagemUsuariosComponent implements OnInit {
  usuarios: UsuarioResponse[] = [];
  mensagemSucesso = '';
  mensagemErro = '';
  paginaAtual = 1;
  tamanhoPagina = 5;
  totalPaginas = 0;
  primeiraPagina = true;
  ultimaPagina = false;
  totalElementos = 0;
  carregando = false;
  paginaSolicitada = 1;

  constructor(private usuarioService: UsuarioService) {}

  ngOnInit(): void {
    this.mensagemSucesso = history.state.mensagemSucesso ?? '';

    if (this.mensagemSucesso) {
      const estadoAtual = { ...history.state };
      delete estadoAtual.mensagemSucesso;

      history.replaceState(estadoAtual, '');
    }

    this.listar(this.paginaAtual);
  }

  listar(pagina: number) {
    if (this.carregando) {
      return;
    }

    this.paginaSolicitada = pagina;
    this.carregando = true;
    this.mensagemErro = '';
    this.usuarioService
      .listar(this.paginaSolicitada, this.tamanhoPagina)
      .subscribe({
        next: (resposta) => {
          this.carregando = false;
          this.usuarios = resposta.conteudo;
          this.totalPaginas = resposta.totalPaginas;
          this.primeiraPagina = resposta.primeiraPagina;
          this.ultimaPagina = resposta.ultimaPagina;
          this.totalElementos = resposta.totalElementos;
          this.paginaAtual = resposta.paginaAtual;
        },
        error: (erro) => {
          this.carregando = false;
          if (erro.status === 0) {
            this.mensagemErro =
              'Não foi possível conectar ao servidor. Verifique a conexão e tente novamente.';
            return;
          }

          this.mensagemErro =
            erro.error?.mensagens?.[0] ??
            'Não foi possível listar os usuarios.';
        },
      });
  }

  proximaPagina() {
    if (!this.ultimaPagina) {
      this.listar(this.paginaAtual + 1);
    }
  }

  voltarPagina() {
    if (this.paginaAtual > 1) {
      this.listar(this.paginaAtual - 1);
    }
  }
}
