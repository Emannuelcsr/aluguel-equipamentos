package br.com.projetosecsr.aluguelequipamentos.unidadeequipamento.response;

import java.time.LocalDate;

import br.com.projetosecsr.aluguelequipamentos.reserva.entidade.Reserva;

public record AluguelAtualUnidadeResponse(
		
		Long reservaId,
		
		String clienteNome,
		
		LocalDate dataInicial,
		
		LocalDate dataFinal	
		
		) {

			public static AluguelAtualUnidadeResponse de(Reserva reserva) {

				return new AluguelAtualUnidadeResponse(reserva.getId(), reserva.getCliente().getNomeRazaoSocial(),
						reserva.getDataInicial(), reserva.getDataFinal());

			}
	
}
