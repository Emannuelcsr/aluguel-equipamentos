export interface EnderecoCepResponse {
  cep: string;
  logradouro: string;
  complemento: string | null;
  bairro: string;
  cidade: string;
  estado: string;
}
