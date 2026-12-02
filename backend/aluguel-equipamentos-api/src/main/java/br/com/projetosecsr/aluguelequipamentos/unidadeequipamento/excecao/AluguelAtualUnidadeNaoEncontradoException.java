package br.com.projetosecsr.aluguelequipamentos.unidadeequipamento.excecao;

public class AluguelAtualUnidadeNaoEncontradoException extends RuntimeException {

	private static final long serialVersionUID = 1L;

	public AluguelAtualUnidadeNaoEncontradoException() {
	    super("A unidade não está alugada.");
	}
}

