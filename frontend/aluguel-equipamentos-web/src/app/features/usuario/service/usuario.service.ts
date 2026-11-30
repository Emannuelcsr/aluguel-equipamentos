import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CadastrarUsuarioRequest } from '../../../core/models/cadastrar-usuario-request';
import { UsuarioResponse } from '../../../core/models/usuario-response';
import { API_URL } from '../../../core/config/api.config';
import { PaginaResponse } from '../../../shared/pagina-response';

@Injectable({
  providedIn: 'root',
})
export class UsuarioService {
  constructor(private http: HttpClient) {}

  cadastrar(dados: CadastrarUsuarioRequest) {
    return this.http.post<UsuarioResponse>(`${API_URL}/usuarios`, dados);
  }

  listar(pagina: number, tamanho: number) {
    return this.http.get<PaginaResponse<UsuarioResponse>>(
      `${API_URL}/usuarios?page=${pagina}&size=${tamanho}`,
    );
  }

  buscarPorId(id: number) {
    return this.http.get<UsuarioResponse>(`${API_URL}/usuarios/${id}`);
  }

  ativarUsuario(id: number) {
    return this.http.patch<UsuarioResponse>(
      `${API_URL}/usuarios/${id}/ativar`,
      null,
    );
  }

  desativarUsuario(id: number) {
    return this.http.patch<UsuarioResponse>(
      `${API_URL}/usuarios/${id}/desativar`,
      null,
    );
  }

}
