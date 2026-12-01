import { Component, OnInit } from '@angular/core';
import {
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
} from '@angular/router';
import { AutenticacaoService } from '../../core/services/autenticacao.service';
import { UsuarioAutenticadoResponse } from '../../core/models/usuario-autenticado-response';
import { NavegacaoService } from '../../core/services/navegacao.service';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { UsuarioService } from '../../features/usuario/service/usuario.service';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, ReactiveFormsModule],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss',
})
export class LayoutComponent implements OnInit {
  usuario: UsuarioAutenticadoResponse | null = null;
  ehAdministrador = false;
  menuAberto = false;
  modalAlterarSenhaAberto = false;
  alterandoSenha = false;
  mensagemErroSenha = '';
  mensagemSucessoSenha = '';

  constructor(
    private autenticacaoService: AutenticacaoService,
    private router: Router,
    private navegacaoService: NavegacaoService,
    private usuarioService: UsuarioService,
  ) {}

  formularioAlterarSenha = new FormGroup({
    senhaAtual: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),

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

  ngOnInit(): void {
    this.usuario = this.autenticacaoService.obterUsuario();

    if (this.usuario?.perfil == 'ADMINISTRADOR') {
      this.ehAdministrador = true;
    } else {
      this.ehAdministrador = false;
    }
  }

  sair(): void {
    this.autenticacaoService.logout();
    this.router.navigate(['/login']);
  }

  alternarMenu(): void {
    this.menuAberto = !this.menuAberto;
  }

  fecharMenu(): void {
    this.menuAberto = false;
  }

  senhasConferem(): boolean {
    const novaSenha = this.formularioAlterarSenha.controls.novaSenha.value;

    const confirmacao =
      this.formularioAlterarSenha.controls.confirmacaoNovaSenha.value;

    return novaSenha === confirmacao;
  }

  abrirModalAlterarSenha(): void {
    this.formularioAlterarSenha.reset();
    this.mensagemErroSenha = '';
    this.mensagemSucessoSenha = '';
    this.modalAlterarSenhaAberto = true;
  }

  fecharModalAlterarSenha(): void {
    if (this.alterandoSenha) {
      return;
    }

    this.modalAlterarSenhaAberto = false;
    this.formularioAlterarSenha.reset();
    this.mensagemErroSenha = '';
  }

  alterarPropriaSenha(): void {
    console.log(
      'Valores do formulário:',
      this.formularioAlterarSenha.getRawValue(),
    );
    if (this.alterandoSenha) {
      return;
    }

    if (this.formularioAlterarSenha.invalid) {
      this.formularioAlterarSenha.markAllAsTouched();
      return;
    }

    if (!this.senhasConferem()) {
      this.mensagemErroSenha = 'As senhas informadas não coincidem.';
      return;
    }

    const valores = this.formularioAlterarSenha.getRawValue();

    const dados = {
      senhaAtual: valores.senhaAtual,
      senhaNova: valores.novaSenha,
      confirmacaoNovaSenha: valores.confirmacaoNovaSenha,
    };

    this.alterandoSenha = true;
    this.mensagemErroSenha = '';

    this.usuarioService.alterarPropriaSenha(dados).subscribe({
      next: () => {
        this.alterandoSenha = false;
        this.fecharModalAlterarSenha();
        this.mensagemSucessoSenha = 'Senha alterada com sucesso!';
        setTimeout(() => {
          this.mensagemSucessoSenha = '';
        }, 5000);
      },
      error: (erro) => {
        this.alterandoSenha = false;
        this.mensagemErroSenha =
          erro.error?.mensagens?.[0] ?? 'Não foi possível alterar a senha.';
      },
    });
  }
}
