import { Routes } from '@angular/router';
import { LoginComponent } from './features/autenticacao/login/login.component';
import { ListagemClientesComponent } from './features/clientes/listagem-clientes/listagem-clientes.component';
import { CadastroClienteComponent } from './features/clientes/cadastro-cliente/cadastro-cliente.component';
import { autenticacaoGuard } from './core/guards/autenticacao.guard';
import { loginGuard } from './core/guards/login.guard';
import { LayoutComponent } from './layout/layout/layout.component';
import { DetalhesClienteComponent } from './features/clientes/detalhes-cliente/detalhes-cliente.component';
import { EditarClientesComponent } from './features/clientes/editar-clientes/editar-clientes.component';
import { ListagemCategoriasComponent } from './features/categoria/listagem-categorias/listagem-categorias.component';
import { CadastroCategoriaComponent } from './features/categoria/cadastro-categoria/categoria.component';
import { EditarCategoriasComponent } from './features/categoria/editar-categorias/editar-categorias.component';
import { DetalhesCategoriaComponent } from './features/categoria/detalhes-categoria/detalhes-categoria.component';
import { administradorGuard } from './core/guards/administrador.guard';
import { CadastroEquipamentoComponent } from './features/equipamento/cadastro-equipamento/cadastro-equipamento.component';
import { ListagemEquipamentosComponent } from './features/equipamento/listagem-equipamentos/listagem-equipamentos.component';
import { DetalhesEquipamentosComponent } from './features/equipamento/detalhes-equipamentos/detalhes-equipamentos.component';
import { EditarEquipamentosComponent } from './features/equipamento/editar-equipamentos/editar-equipamentos.component';
import { ListagemUnidadesEquipamentoComponent } from './features/unidade-equipamento/listagem-unidades-equipamento/listagem-unidades-equipamento.component';
import { DetalhesUnidadeEquipamentoComponent } from './features/unidade-equipamento/detalhes-unidade-equipamento/detalhes-unidade-equipamento.component';
import { CadastroReservaComponent } from './features/reserva/cadastro-reserva/cadastro-reserva.component';
import { ListagemReservaComponent } from './features/reserva/listagem-reserva/listagem-reserva.component';
import { DetalhesReservaComponent } from './features/reserva/detalhes-reserva/detalhes-reserva.component';
import { CadastroRetiradaComponent } from './features/retirada/cadastro-retirada/cadastro-retirada.component';
import { ListagemRetiradasComponent } from './features/retirada/listagem-retiradas/listagem-retiradas.component';
import { DetalhesRetiradaComponent } from './features/retirada/detalhes-retirada/detalhes-retirada.component';
import { CadastroDevolucaoComponent } from './features/devolucao/cadastro-devolucao/cadastro-devolucao.component';
import { ListagemDevolucaoComponent } from './features/devolucao/listagem-devolucao/listagem-devolucao.component';
import { DetalhesDevolucaoComponent } from './features/devolucao/detalhes-devolucao/detalhes-devolucao.component';
import { CadastroUsuarioComponent } from './features/usuario/cadastro-usuario/cadastro-usuario.component';
import { ListagemUsuariosComponent } from './features/usuario/listagem-usuarios/listagem-usuarios.component';
import { DetalhesUsuariosComponent } from './features/usuario/detalhes-usuarios/detalhes-usuarios.component';
import { EditarUsuariosComponent } from './features/usuario/editar-usuarios/editar-usuarios.component';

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
      {
        path: 'clientes',
        component: ListagemClientesComponent,
      },
      {
        path: 'clientes/novo',
        component: CadastroClienteComponent,
      },
      {
        path: 'clientes/detalhes/:id',
        component: DetalhesClienteComponent,
      },
      {
        path: 'clientes/editar/:id',
        component: EditarClientesComponent,
      },
      {
        path: 'categorias',
        component: ListagemCategoriasComponent,
      },
      {
        path: 'categorias/novo',
        component: CadastroCategoriaComponent,
        canActivate: [administradorGuard],
      },
      {
        path: 'categorias/editar/:id',
        component: EditarCategoriasComponent,
        canActivate: [administradorGuard],
      },
      {
        path: 'categorias/detalhes/:id',
        component: DetalhesCategoriaComponent,
      },
      {
        path: 'equipamentos',
        component: ListagemEquipamentosComponent,
      },
      {
        path: 'equipamentos/novo',
        component: CadastroEquipamentoComponent,
        canActivate: [administradorGuard],
      },
      {
        path: 'equipamentos/detalhes/:id',
        component: DetalhesEquipamentosComponent,
      },
      {
        path: 'equipamentos/editar/:id',
        component: EditarEquipamentosComponent,
        canActivate: [administradorGuard],
      },
      {
        path: 'equipamentos/:id/unidades',
        component: ListagemUnidadesEquipamentoComponent,
      },
      {
        path: 'equipamentos/unidades/detalhes/:id',
        component: DetalhesUnidadeEquipamentoComponent,
      },
      {
        path: 'reservas/novo',
        component: CadastroReservaComponent,
      },
      {
        path: 'reservas',
        component: ListagemReservaComponent,
      },
      {
        path: 'reservas/detalhes/:id',
        component: DetalhesReservaComponent,
      },
      {
        path: 'retiradas/nova/:reservaId',
        component: CadastroRetiradaComponent,
      },
      {
        path: 'retiradas',
        component: ListagemRetiradasComponent,
      },
      {
        path: 'retiradas/detalhes/:id',
        component: DetalhesRetiradaComponent,
      },

      {
        path: 'devolucoes/nova/:reservaId',
        component: CadastroDevolucaoComponent,
      },
      {
        path: 'devolucoes',
        component: ListagemDevolucaoComponent,
      },
      {
        path: 'devolucoes/detalhes/:id',
        component: DetalhesDevolucaoComponent,
      },
      {
        path: 'usuarios',
        component: ListagemUsuariosComponent,
        canActivate: [administradorGuard],
      },
      {
        path: 'usuarios/novo',
        component: CadastroUsuarioComponent,
        canActivate: [administradorGuard],
      },
      {
        path: 'usuarios/detalhes/:id',
        component: DetalhesUsuariosComponent,
        canActivate: [administradorGuard],
      },
      {
        path: 'usuarios/editar/:id',
        component: EditarUsuariosComponent,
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
