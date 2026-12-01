import { Component, OnInit } from '@angular/core';
import { UsuarioResponse } from '../../../core/models/usuario-response';
import { UsuarioService } from '../service/usuario.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { perfilUsuario } from '../../../core/models/perfil-enum';
import { AtualizarUsuarioRequest } from '../../../core/models/atualizar-usuario-request';
import { NavegacaoService } from '../../../core/services/navegacao.service';

@Component({
  selector: 'app-editar-usuarios',
  imports: [ReactiveFormsModule],
  templateUrl: './editar-usuarios.component.html',
  styleUrl: './editar-usuarios.component.scss'
})
export class EditarUsuariosComponent implements OnInit {
    usuario!: UsuarioResponse;
    mensagemErro = '';
    carregando = false;
    id!: number;
    atualizando = false;
  
  
  constructor(
    private route: ActivatedRoute,
    private usuarioService: UsuarioService,
    private router: Router,
    private navegacaoService: NavegacaoService,
  ) {}


    formularioAtualizacao = new FormGroup({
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

    perfil: new FormControl<perfilUsuario | null>(null, {
      nonNullable: true,
      validators: [Validators.required],
    }),
  });

  ngOnInit(): void {

    const idParametro = this.route.snapshot.paramMap.get('id');

    if (idParametro) {
      this.id = Number(idParametro);

      if (!Number.isInteger(this.id) || this.id <= 0) {
        this.mensagemErro = 'ID do usuário inválido.';
        return;
      }

      this.carregando = true;

      this.usuarioService.buscarPorId(this.id).subscribe({
        next: (usuario) => {
          this.carregando = false;
          this.usuario = usuario;
          this.formularioAtualizacao.patchValue({
            nome: usuario.nome,
            email: usuario.email,
            perfil:usuario.perfil,
          });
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
      this.mensagemErro = 'ID do usuario não informado.';
    }   
  }

    atualizar() {
      if (this.atualizando) {
        return;
      }
  
      if (this.formularioAtualizacao.invalid) {
        this.formularioAtualizacao.markAllAsTouched();
        return;
      }
  
      const dados = this.formularioAtualizacao.getRawValue();
  
         if (dados.perfil === null) {
      return;
    }
  
      const dadosAtualizacao: AtualizarUsuarioRequest = {
        ...dados,
        perfil: dados.perfil,
      };
  
      this.atualizando = true;
      this.mensagemErro = '';
      this.usuarioService.editarUsuario(this.id, dadosAtualizacao).subscribe({
        next: (resposta) => {
          this.atualizando = false;
  
          this.router.navigate(['/usuarios'], {
            state: {
              mensagemSucesso: 'Usuário atualizado com sucesso!',
            },
          });
        },  
        error: (erro) => {
          this.atualizando = false;
          if (erro.status === 0) {
            this.mensagemErro =
              'Não foi possível conectar ao servidor. Verifique a conexão e tente novamente.';
            return;
          }  
          this.mensagemErro =
            erro.error?.mensagens?.[0] ?? 'Não foi possível editar o usuário.';
        },
      });
    }


      voltar(): void {
    this.navegacaoService.voltar('/usuarios');
  }
}
