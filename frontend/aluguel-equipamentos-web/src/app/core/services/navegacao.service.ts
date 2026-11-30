import { Injectable } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class NavegacaoService {
  private rotaAnterior: string | null = null;
  private rotaAtual: string | null = null;
  private voltando = false;

  constructor(private router: Router) {
    this.router.events
      .pipe(filter((evento) => evento instanceof NavigationEnd))
      .subscribe((evento) => {
        if (this.voltando) {
          this.rotaAnterior = null;
          this.rotaAtual = evento.urlAfterRedirects;
          this.voltando = false;
          return;
        }

        this.rotaAnterior = this.rotaAtual;
        this.rotaAtual = evento.urlAfterRedirects;
      });
  }

  voltar(rotaPadrao: string = '/clientes'): void {
    const destino =
      this.rotaAnterior && !this.rotaAnterior.startsWith('/login')
        ? this.rotaAnterior
        : rotaPadrao;

    this.voltando = true;

    this.router.navigateByUrl(destino, { replaceUrl: true })
      .then((navegou) => {
        if (!navegou) {
          this.voltando = false;
        }
      })
      .catch(() => {
        this.voltando = false;
      });
  }
}