import { Component } from '@angular/core';
import { UsuarioService } from '../service/usuario.service';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { perfilUsuario } from '../../../core/models/perfil-enum';
import { UsuarioResponse } from '../../../core/models/usuario-response';
import { CadastrarUsuarioRequest } from '../../../core/models/cadastrar-usuario-request';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cadastro-usuario',
  imports: [ReactiveFormsModule],
  templateUrl: './cadastro-usuario.component.html',
  styleUrl: './cadastro-usuario.component.scss',
})
export class CadastroUsuarioComponent {
  mensagemErro = '';
  mensagemSucesso = '';
  criando = false;
  usuarios: UsuarioResponse[] = [];

  constructor(
    private usuarioService: UsuarioService,
    private router: Router,
  ) {}

  formularioCadastro = new FormGroup({
    nome: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(150),
      ],
    }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.maxLength(254),
        Validators.email,
      ],
    }),
    senha: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.minLength(15),
        Validators.maxLength(64),
      ],
    }),
    perfil: new FormControl<perfilUsuario | null>(null, {
      nonNullable: true,
      validators: [Validators.required],
    }),
  });

  cadastrar() {
    if (this.criando) {
      return;
    }

    if (this.formularioCadastro.invalid) {
      this.formularioCadastro.markAllAsTouched();
      return;
    }

    const dadosCadastro = this.formularioCadastro.getRawValue();

    if (dadosCadastro.perfil === null) {
      return;
    }

    const usuario: CadastrarUsuarioRequest = {
      ...dadosCadastro,
      perfil: dadosCadastro.perfil,
    };

    this.mensagemErro = '';
    this.criando = true;

    this.usuarioService.cadastrar(usuario).subscribe({
      next: (resposta) => {
        this.criando = false;

        this.router.navigate(['/usuarios'], {
          state: {
            mensagemSucesso: 'Usuario cadastrado com sucesso!',
          },
        });
      },
      error: (erro) => {
        this.criando = false;

        if (erro.status === 0) {
          this.mensagemErro =
            'Não foi possível conectar ao servidor. Verifique a conexão e tente novamente.';
          return;
        }

        this.mensagemErro =
          erro.error?.mensagens?.[0] ?? 'Não foi possível cadastrar o usuario.';
      },
    });
  }
}
