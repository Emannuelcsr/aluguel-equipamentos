import { perfilUsuario } from "./perfil-enum";

export interface UsuarioResponse {

  id: number;
  nome: string;  
  email: string;
  perfil:perfilUsuario[];
  ativo:boolean;
  dataCriacao:string
  dataAtualizacao:string;
}



