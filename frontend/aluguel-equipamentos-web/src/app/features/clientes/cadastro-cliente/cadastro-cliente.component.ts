import { Component, OnInit } from '@angular/core';
import { ClienteService } from '../service/cliente.service';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CadastrarClienteRequest } from '../../../core/models/cadastrar-cliente-request';
import { NgxMaskDirective, provideNgxMask } from 'ngx-mask';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-cadastro-cliente',
  imports: [ReactiveFormsModule, NgxMaskDirective, RouterLink],
  providers: [provideNgxMask()],
  templateUrl: './cadastro-cliente.component.html',
  styleUrl: './cadastro-cliente.component.scss',
})
export class CadastroClienteComponent implements OnInit {
  mensagemErro = '';
  mensagemSucesso = '';
  criando = false;
  consultandoCep = false;

  constructor(
    private clienteService: ClienteService,
    private router: Router,
  ) {}

  formularioCadastro = new FormGroup({
    tipo: new FormControl<'PF' | 'PJ' | ''>('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    nomeRazaoSocial: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(150),
      ],
    }),
    nomeFantasia: new FormControl('', {
      nonNullable: true,
      validators: [Validators.maxLength(150)],
    }),
    documento: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.minLength(11),
        Validators.maxLength(14),
      ],
    }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.email,
        Validators.maxLength(150),
      ],
    }),
    telefone: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/^\d{10,11}$/)],
    }),
    cep: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/^\d{8}$/)],
    }),
    logradouro: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(150)],
    }),
    numero: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(20)],
    }),
    complemento: new FormControl('', {
      nonNullable: true,
      validators: [Validators.maxLength(100)],
    }),
    bairro: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(100)],
    }),
    cidade: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(100)],
    }),
    estado: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/^[A-Za-z]{2}$/)],
    }),
  });

  ngOnInit(): void {
    this.formularioCadastro.controls.tipo.valueChanges.subscribe((tipo) => {
      this.formularioCadastro.controls.documento.reset();
      if (tipo === 'PF') {
        this.formularioCadastro.controls.nomeFantasia.reset();
        this.formularioCadastro.controls.documento.setValidators([
          Validators.required,
          Validators.minLength(11),
          Validators.maxLength(11),
          Validators.pattern(/^\d{11}$/),
        ]);
      }

      if (tipo === 'PJ') {
        this.formularioCadastro.controls.documento.setValidators([
          Validators.required,
          Validators.minLength(14),
          Validators.maxLength(14),
          Validators.pattern(/^\d{14}$/),
        ]);
      }

      this.formularioCadastro.controls.documento.updateValueAndValidity();
    });
  }

  cadastrar() {
    if (this.criando || this.consultandoCep) {
      return;
    }

    if (this.formularioCadastro.invalid) {
      this.formularioCadastro.markAllAsTouched();
      return;
    }

    const dadosCadastro = this.formularioCadastro.getRawValue();

    if (dadosCadastro.tipo === '') {
      return;
    }

    const nomeFantasia =
      dadosCadastro.tipo === 'PJ' ? dadosCadastro.nomeFantasia || null : null;

    const complemento = dadosCadastro.complemento || null;
    const cliente: CadastrarClienteRequest = {
      ...dadosCadastro,
      tipo: dadosCadastro.tipo,
      nomeFantasia,
      complemento,
      estado: dadosCadastro.estado.toUpperCase(),
    };
    this.mensagemErro = '';
    this.criando = true;
    this.clienteService.cadastrar(cliente).subscribe({
      next: () => {
        this.criando = false;

        this.router.navigate(['/clientes'], {
          state: {
            mensagemSucesso: 'Cliente cadastrado com sucesso!',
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
          erro.error?.mensagens?.[0] ?? 'Não foi possível cadastrar o cliente.';
      },
    });
  }

  consultarCep() {
    if (this.consultandoCep) {
      return;
    }

    if (this.formularioCadastro.controls.cep.invalid) {
      this.formularioCadastro.controls.cep.markAsTouched();
      return;
    }

    const cep = this.formularioCadastro.controls.cep.value;
    this.mensagemErro = '';
    this.consultandoCep = true;
    this.clienteService.consultarCep(cep).subscribe({
      next: (resposta) => {
        this.consultandoCep = false;
        this.formularioCadastro.patchValue({
          logradouro: resposta.logradouro,
          complemento: resposta.complemento ?? '',
          bairro: resposta.bairro,
          cidade: resposta.cidade,
          estado: resposta.estado,
        });
      },
      error: (erro) => {
        this.consultandoCep = false;
        if (erro.status === 0) {
          this.mensagemErro =
            'Não foi possível conectar ao servidor. Verifique a conexão e tente novamente.';
          return;
        }

        this.mensagemErro =
          erro.error?.mensagens?.[0] ??
          'Não foi possível carregar os dados do endereço.';
      },
    });
  }
}
