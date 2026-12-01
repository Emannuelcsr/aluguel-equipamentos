import { Component, OnInit } from '@angular/core';
import { UsuarioService } from '../service/usuario.service';
import { UsuarioResponse } from '../../../core/models/usuario-response';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-detalhes-usuarios',
  imports: [DatePipe, RouterLink, ReactiveFormsModule],
  templateUrl: './detalhes-usuarios.component.html',
  styleUrl: './detalhes-usuarios.component.scss',
})
export class DetalhesUsuariosComponent implements OnInit {
  usuario!: UsuarioResponse;
  mensagemErro = '';
  carregando = false;
  id!: number;
  desativando = false;
  ativando = false;
  atualizando = false;
  redefinindo = false;
  mensagemSucesso = '';
  modalRedefinirSenhaAberto = false;
  mensagemErroSenha = '';

  constructor(
    private usuarioService: UsuarioService,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    const idParametro = this.route.snapshot.paramMap.get('id');

    if (idParametro) {
      this.id = Number(idParametro);

      if (!Number.isInteger(this.id) || this.id <= 0) {
        this.mensagemErro = 'ID do usuario inválido.';
        return;
      }
      this.carregando = true;
      this.mensagemErro = '';
      this.usuarioService.buscarPorId(this.id).subscribe({
        next: (resposta) => {
          this.mensagemErro = '';
          this.carregando = false;
          this.usuario = resposta;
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
            'Não foi possível carregar os dados do usuario.';
        },
      });
    } else {
      this.mensagemErro = 'ID do usuario não informada.';
    }
  }

  formularioSenha = new FormGroup({
    novaSenha: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.minLength(15),
        Validators.maxLength(64),
      ],
    }),

    confirmacaoNovaSenha: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.minLength(15),
        Validators.maxLength(64),
      ],
    }),
  });

  senhasConferem(): boolean {
    const novaSenha = this.formularioSenha.controls.novaSenha.value;
    const confirmacao =
      this.formularioSenha.controls.confirmacaoNovaSenha.value;

    return novaSenha === confirmacao;
  }

  desativarUsuario() {
    if (this.desativando) {
      return;
    }

    const confirmou = confirm('Deseja realmente desativar este usuario?');

    if (!confirmou) {
      return;
    }

    this.desativando = true;
    this.mensagemErro = '';
    this.mensagemSucesso = '';
    this.usuarioService.desativarUsuario(this.id).subscribe({
      next: (resposta) => {
        this.mensagemErro = '';
        this.mensagemSucesso = 'Usuario desativado com sucesso!';
        this.desativando = false;
        this.usuario.ativo = resposta.ativo;
      },
      error: (erro) => {
        this.desativando = false;
        this.mensagemSucesso = '';
        if (erro.status === 0) {
          this.mensagemErro =
            'Não foi possível conectar ao servidor. Verifique a conexão e tente novamente.';
          return;
        }

        this.mensagemErro =
          erro.error?.mensagens?.[0] ?? 'Não foi possível desativar o usuário.';
      },
    });
  }

  ativarUsuario() {
    if (this.ativando) {
      return;
    }

    const confirmou = confirm('Deseja realmente ativar este usuário?');

    if (!confirmou) {
      return;
    }
    this.ativando = true;
    this.mensagemErro = '';
    this.mensagemSucesso = '';
    this.usuarioService.ativarUsuario(this.id).subscribe({
      next: (resposta) => {
        this.mensagemErro = '';
        this.mensagemSucesso = 'Usuário ativado com sucesso!';
        this.ativando = false;
        this.usuario.ativo = resposta.ativo;
      },
      error: (erro) => {
        this.ativando = false;

        this.mensagemSucesso = '';
        if (erro.status === 0) {
          this.mensagemErro =
            'Não foi possível conectar ao servidor. Verifique a conexão e tente novamente.';
          return;
        }

        this.mensagemErro =
          erro.error?.mensagens?.[0] ?? 'Não foi possível ativar o usuário.';
      },
    });
  }

  atualizarUsuario() {}

  redefinirSenhaUsuario(): void {
  

    if (this.redefinindo) {
      return;
    }

    if (this.formularioSenha.invalid) {
      this.formularioSenha.markAllAsTouched();
      return;
    }

    if (!this.senhasConferem()) {
      this.mensagemErroSenha = 'As senhas informadas não coincidem.';
      return;
    }

    const dados = this.formularioSenha.getRawValue();

    this.redefinindo = true;
    this.mensagemErro = '';

    this.usuarioService.redefinirSenha(this.id, dados).subscribe({
      next: () => {
        this.redefinindo = false;
        this.fecharModalRedefinirSenha();
        this.formularioSenha.reset();
        this.mensagemSucesso = 'Senha redefinida com sucesso!';
      },
      error: (erro) => {
        this.redefinindo = false;

        this.mensagemErroSenha =
          erro.error?.mensagens?.[0] ?? 'Não foi possível redefinir a senha.';
      },
    });
  }

  abrirModalRedefinirSenha(): void {
    this.mensagemErroSenha = '';
    this.formularioSenha.reset();
    this.modalRedefinirSenhaAberto = true;
  }

  fecharModalRedefinirSenha(): void {
    if (this.redefinindo) {
      return;
    }

    this.modalRedefinirSenhaAberto = false;
  }
}
