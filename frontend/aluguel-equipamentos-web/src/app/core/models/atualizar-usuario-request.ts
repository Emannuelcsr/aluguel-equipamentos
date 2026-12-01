import { perfilUsuario } from "./perfil-enum";

export interface AtualizarUsuarioRequest {
  nome: string;
  email: string;
  perfil: perfilUsuario;  
}

