import { Routes } from '@angular/router';
import { LoginComponent } from './features/autenticacao/login/login.component';
import { LayoutComponent } from './layout/layout/layout.component';
import { autenticacaoGuard } from './core/guards/autenticacao.guard';
import { loginGuard } from './core/guards/login.guard';
import { administradorGuard } from './core/guards/administrador.guard';

export const routes: Routes = [
  {
    path: 'login',
    component: LoginComponent,
    canActivate: [loginGuard],
  },
  {
    path: '',
    component: LayoutComponent,
    canActivate: [autenticacaoGuard],
    children: [
      // CLIENTES
      {
        path: 'clientes',
        loadComponent: () =>
          import('./features/clientes/listagem-clientes/listagem-clientes.component').then(
            (m) => m.ListagemClientesComponent,
          ),
      },
      {
        path: 'clientes/novo',
        loadComponent: () =>
          import('./features/clientes/cadastro-cliente/cadastro-cliente.component').then(
            (m) => m.CadastroClienteComponent,
          ),
      },
      {
        path: 'clientes/detalhes/:id',
        loadComponent: () =>
          import('./features/clientes/detalhes-cliente/detalhes-cliente.component').then(
            (m) => m.DetalhesClienteComponent,
          ),
      },
      {
        path: 'clientes/editar/:id',
        loadComponent: () =>
          import('./features/clientes/editar-clientes/editar-clientes.component').then(
            (m) => m.EditarClientesComponent,
          ),
      },

      // CATEGORIAS
      {
        path: 'categorias',
        loadComponent: () =>
          import('./features/categoria/listagem-categorias/listagem-categorias.component').then(
            (m) => m.ListagemCategoriasComponent,
          ),
      },
      {
        path: 'categorias/novo',
        loadComponent: () =>
          import('./features/categoria/cadastro-categoria/categoria.component').then(
            (m) => m.CadastroCategoriaComponent,
          ),
        canActivate: [administradorGuard],
      },
      {
        path: 'categorias/editar/:id',
        loadComponent: () =>
          import('./features/categoria/editar-categorias/editar-categorias.component').then(
            (m) => m.EditarCategoriasComponent,
          ),
        canActivate: [administradorGuard],
      },
      {
        path: 'categorias/detalhes/:id',
        loadComponent: () =>
          import('./features/categoria/detalhes-categoria/detalhes-categoria.component').then(
            (m) => m.DetalhesCategoriaComponent,
          ),
      },

      // EQUIPAMENTOS
      {
        path: 'equipamentos',
        loadComponent: () =>
          import('./features/equipamento/listagem-equipamentos/listagem-equipamentos.component').then(
            (m) => m.ListagemEquipamentosComponent,
          ),
      },
      {
        path: 'equipamentos/novo',
        loadComponent: () =>
          import('./features/equipamento/cadastro-equipamento/cadastro-equipamento.component').then(
            (m) => m.CadastroEquipamentoComponent,
          ),
        canActivate: [administradorGuard],
      },
      {
        path: 'equipamentos/detalhes/:id',
        loadComponent: () =>
          import('./features/equipamento/detalhes-equipamentos/detalhes-equipamentos.component').then(
            (m) => m.DetalhesEquipamentosComponent,
          ),
      },
      {
        path: 'equipamentos/editar/:id',
        loadComponent: () =>
          import('./features/equipamento/editar-equipamentos/editar-equipamentos.component').then(
            (m) => m.EditarEquipamentosComponent,
          ),
        canActivate: [administradorGuard],
      },

      // UNIDADES DE EQUIPAMENTO
      {
        path: 'equipamentos/:id/unidades',
        loadComponent: () =>
          import('./features/unidade-equipamento/listagem-unidades-equipamento/listagem-unidades-equipamento.component').then(
            (m) => m.ListagemUnidadesEquipamentoComponent,
          ),
      },
      {
        path: 'equipamentos/unidades/detalhes/:id',
        loadComponent: () =>
          import('./features/unidade-equipamento/detalhes-unidade-equipamento/detalhes-unidade-equipamento.component').then(
            (m) => m.DetalhesUnidadeEquipamentoComponent,
          ),
      },

      // RESERVAS
      {
        path: 'reservas/novo',
        loadComponent: () =>
          import('./features/reserva/cadastro-reserva/cadastro-reserva.component').then(
            (m) => m.CadastroReservaComponent,
          ),
      },
      {
        path: 'reservas',
        loadComponent: () =>
          import('./features/reserva/listagem-reserva/listagem-reserva.component').then(
            (m) => m.ListagemReservaComponent,
          ),
      },
      {
        path: 'reservas/detalhes/:id',
        loadComponent: () =>
          import('./features/reserva/detalhes-reserva/detalhes-reserva.component').then(
            (m) => m.DetalhesReservaComponent,
          ),
      },

      // RETIRADAS
      {
        path: 'retiradas/nova/:reservaId',
        loadComponent: () =>
          import('./features/retirada/cadastro-retirada/cadastro-retirada.component').then(
            (m) => m.CadastroRetiradaComponent,
          ),
      },
      {
        path: 'retiradas',
        loadComponent: () =>
          import('./features/retirada/listagem-retiradas/listagem-retiradas.component').then(
            (m) => m.ListagemRetiradasComponent,
          ),
      },
      {
        path: 'retiradas/detalhes/:id',
        loadComponent: () =>
          import('./features/retirada/detalhes-retirada/detalhes-retirada.component').then(
            (m) => m.DetalhesRetiradaComponent,
          ),
      },

      // DEVOLUÇÕES
      {
        path: 'devolucoes/nova/:reservaId',
        loadComponent: () =>
          import('./features/devolucao/cadastro-devolucao/cadastro-devolucao.component').then(
            (m) => m.CadastroDevolucaoComponent,
          ),
      },
      {
        path: 'devolucoes',
        loadComponent: () =>
          import('./features/devolucao/listagem-devolucao/listagem-devolucao.component').then(
            (m) => m.ListagemDevolucaoComponent,
          ),
      },
      {
        path: 'devolucoes/detalhes/:id',
        loadComponent: () =>
          import('./features/devolucao/detalhes-devolucao/detalhes-devolucao.component').then(
            (m) => m.DetalhesDevolucaoComponent,
          ),
      },

      // USUÁRIOS
      {
        path: 'usuarios',
        loadComponent: () =>
          import('./features/usuario/listagem-usuarios/listagem-usuarios.component').then(
            (m) => m.ListagemUsuariosComponent,
          ),
        canActivate: [administradorGuard],
      },
      {
        path: 'usuarios/novo',
        loadComponent: () =>
          import('./features/usuario/cadastro-usuario/cadastro-usuario.component').then(
            (m) => m.CadastroUsuarioComponent,
          ),
        canActivate: [administradorGuard],
      },
      {
        path: 'usuarios/detalhes/:id',
        loadComponent: () =>
          import('./features/usuario/detalhes-usuarios/detalhes-usuarios.component').then(
            (m) => m.DetalhesUsuariosComponent,
          ),
        canActivate: [administradorGuard],
      },
      {
        path: 'usuarios/editar/:id',
        loadComponent: () =>
          import('./features/usuario/editar-usuarios/editar-usuarios.component').then(
            (m) => m.EditarUsuariosComponent,
          ),
        canActivate: [administradorGuard],
      },
    ],
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: '**',
    redirectTo: 'clientes',
  },
];