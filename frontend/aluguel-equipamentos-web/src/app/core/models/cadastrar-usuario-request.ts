import { perfilUsuario } from "./perfil-enum";

export interface CadastrarUsuarioRequest {  
  nome: string;
  email: string;
  senha: string;
  perfil: perfilUsuario;  
}
