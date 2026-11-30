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

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss',
})
export class LayoutComponent  implements OnInit{
  usuario: UsuarioAutenticadoResponse | null = null;
  ehAdministrador = false;
menuAberto = false;


  constructor(
    private autenticacaoService: AutenticacaoService,
    private router: Router,
    private navegacaoService: NavegacaoService,
  ) {}

ngOnInit(): void {
  

  this.usuario = this.autenticacaoService.obterUsuario();

  if(this.usuario?.perfil == 'ADMINISTRADOR'){
    this.ehAdministrador = true;
  }else{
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

}
