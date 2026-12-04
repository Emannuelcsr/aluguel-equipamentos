-- ==================================================
-- SISTEMA DE ALUGUEL DE EQUIPAMENTOS
-- DADOS FICTÍCIOS PARA DEMONSTRAÇÃO
-- Executar somente em um banco de demonstração vazio,
-- após a inicialização do sistema e do administrador.
-- ==================================================

BEGIN;

-- ==================================================
-- VALIDAÇÃO INICIAL
-- ==================================================

DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM clientes)
        OR EXISTS (SELECT 1 FROM categorias)
        OR EXISTS (SELECT 1 FROM equipamentos)
        OR EXISTS (SELECT 1 FROM unidades_equipamento)
        OR EXISTS (SELECT 1 FROM reservas)
    THEN
        RAISE EXCEPTION
            'Execute este script somente em um banco de demonstração vazio.';
    END IF;

    IF NOT EXISTS (
        SELECT 1 FROM usuarios
        WHERE perfil = 'ADMINISTRADOR'
          AND ativo = TRUE
    ) THEN
        RAISE EXCEPTION
            'É necessário possuir um administrador ativo.';
    END IF;
END $$;

-- ==================================================
-- CATEGORIAS
-- ==================================================

INSERT INTO categorias (nome, descricao)
VALUES
    ('Ferramentas elétricas', 'Ferramentas elétricas profissionais'),
    ('Construção civil', 'Equipamentos utilizados em obras'),
    ('Jardinagem', 'Equipamentos para manutenção de jardins'),
    ('Limpeza', 'Equipamentos para limpeza profissional'),
    ('Soldagem', 'Equipamentos para serviços de soldagem'),
    ('Compactação', 'Equipamentos para compactação de solos');

-- ==================================================
-- EQUIPAMENTOS
-- ==================================================

INSERT INTO equipamentos
    (nome, descricao, valor_diaria, categoria_id)
SELECT
    dados.nome,
    dados.descricao,
    dados.valor_diaria,
    categorias.id
FROM (
    VALUES
        ('Furadeira de impacto', 'Furadeira profissional 750W',
            35.00, 'Ferramentas elétricas'),

        ('Martelete rompedor', 'Martelete para demolição',
            95.00, 'Ferramentas elétricas'),

        ('Esmerilhadeira', 'Esmerilhadeira angular profissional',
            40.00, 'Ferramentas elétricas'),

        ('Betoneira 400L', 'Betoneira para preparação de concreto',
            120.00, 'Construção civil'),

        ('Vibrador de concreto', 'Vibrador elétrico profissional',
            85.00, 'Construção civil'),

        ('Cortador de piso', 'Equipamento para corte de pisos',
            70.00, 'Construção civil'),

        ('Roçadeira', 'Roçadeira profissional',
            65.00, 'Jardinagem'),

        ('Cortador de grama', 'Cortador de grama elétrico',
            55.00, 'Jardinagem'),

        ('Lavadora de alta pressão', 'Lavadora profissional',
            60.00, 'Limpeza'),

        ('Aspirador industrial', 'Aspirador de sólidos e líquidos',
            50.00, 'Limpeza'),

        ('Máquina de solda', 'Inversora de soldagem',
            80.00, 'Soldagem'),

        ('Placa compactadora', 'Compactadora de solo',
            150.00, 'Compactação')

) AS dados(nome, descricao, valor_diaria, categoria)
JOIN categorias
    ON categorias.nome = dados.categoria;

-- ==================================================
-- UNIDADES DE EQUIPAMENTOS
-- Três unidades para cada equipamento
-- ==================================================

WITH novas_unidades AS MATERIALIZED (
    SELECT
        nextval('unidades_equipamento_seq') AS id,
        e.id AS equipamento_id
    FROM equipamentos e
    CROSS JOIN generate_series(1, 3)
)
INSERT INTO unidades_equipamento
    (id, codigo, equipamento_id, status, ativo)
SELECT
    id,
    'UNI-' || LPAD(id::TEXT, GREATEST(6, LENGTH(id::TEXT)), '0'),
    equipamento_id,
    'DISPONIVEL',
    TRUE
FROM novas_unidades;

-- ==================================================
-- CLIENTES
-- Documentos sintéticos com dígitos verificadores.
-- Contatos destinados exclusivamente à demonstração.
-- ==================================================

INSERT INTO clientes (
    tipo,
    nome_razao_social,
    nome_fantasia,
    documento,
    email,
    telefone,
    cep,
    logradouro,
    numero,
    bairro,
    cidade,
    estado
)
VALUES
    ('PF', 'Cliente Demonstração 01', NULL,
     '00000000191', 'cliente01@example.com',
     '47000000001', '88330000',
     'Rua Fictícia A', '100', 'Centro',
     'Balneário Camboriú', 'SC'),

    ('PF', 'Cliente Demonstração 02', NULL,
     '00000000272', 'cliente02@example.com',
     '47000000002', '88330000',
     'Rua Fictícia B', '200', 'Centro',
     'Balneário Camboriú', 'SC'),

    ('PF', 'Cliente Demonstração 03', NULL,
     '00000000353', 'cliente03@example.com',
     '47000000003', '88330000',
     'Rua Fictícia C', '300', 'Centro',
     'Balneário Camboriú', 'SC'),

    ('PF', 'Cliente Demonstração 04', NULL,
     '00000000434', 'cliente04@example.com',
     '47000000004', '88301000',
     'Rua Fictícia D', '400', 'Centro',
     'Itajaí', 'SC'),

    ('PF', 'Cliente Demonstração 05', NULL,
     '00000000515', 'cliente05@example.com',
     '47000000005', '88301000',
     'Rua Fictícia E', '500', 'Centro',
     'Itajaí', 'SC'),

    ('PF', 'Cliente Demonstração 06', NULL,
     '00000000604', 'cliente06@example.com',
     '47000000006', '88301000',
     'Rua Fictícia F', '600', 'Centro',
     'Itajaí', 'SC'),

    ('PJ', 'Construtora Demonstração Ltda',
     'Construtora Demo',
     '00000001000131', 'construtora@example.com',
     '47000000007', '88330000',
     'Rua Fictícia G', '700', 'Centro',
     'Balneário Camboriú', 'SC'),

    ('PJ', 'Reformas Demonstração Ltda',
     'Reformas Demo',
     '00000002000184', 'reformas@example.com',
     '47000000008', '88301000',
     'Rua Fictícia H', '800', 'Centro',
     'Itajaí', 'SC'),

    ('PJ', 'Jardinagem Demonstração Ltda',
     'Jardinagem Demo',
     '00000003000128', 'jardinagem@example.com',
     '47000000009', '88330000',
     'Rua Fictícia I', '900', 'Centro',
     'Balneário Camboriú', 'SC'),

    ('PJ', 'Serviços Demonstração Ltda',
     'Serviços Demo',
     '00000004000173', 'servicos@example.com',
     '47000000010', '88301000',
     'Rua Fictícia J', '1000', 'Centro',
     'Itajaí', 'SC');

-- ==================================================
-- RESERVAS E ITENS
-- ==================================================

DO $$
DECLARE
    dados RECORD;

    v_cliente_id BIGINT;
    v_unidade_id BIGINT;
    v_reserva_id BIGINT;
    v_item_reserva_id BIGINT;
    v_usuario_id BIGINT;
    v_retirada_id BIGINT;
    v_devolucao_id BIGINT;

    v_valor_diaria NUMERIC(10,2);
    v_valor_total NUMERIC(10,2);
    v_quantidade_dias BIGINT;

    v_data_inicial DATE;
    v_data_final DATE;
    v_data_retirada TIMESTAMPTZ;

BEGIN

    SELECT id
    INTO v_usuario_id
    FROM usuarios
    WHERE perfil = 'ADMINISTRADOR'
      AND ativo = TRUE
    ORDER BY id
    LIMIT 1;

    FOR dados IN
        SELECT *
        FROM (
            VALUES
                ('cliente01@example.com',
                 'Furadeira de impacto',
                 2, 5, 'SOLICITADA'),

                ('cliente02@example.com',
                 'Betoneira 400L',
                 0, 4, 'APROVADA'),

                ('cliente03@example.com',
                 'Roçadeira',
                 3, 6, 'REJEITADA'),

                ('cliente04@example.com',
                 'Esmerilhadeira',
                 5, 8, 'CANCELADA'),

                ('cliente05@example.com',
                 'Martelete rompedor',
                 -1, 3, 'EM_ANDAMENTO'),

                ('cliente06@example.com',
                 'Lavadora de alta pressão',
                 -10, -7, 'FINALIZADA')

        ) AS d(
            email,
            equipamento,
            inicio,
            fim,
            status
        )

    LOOP

        SELECT id
        INTO STRICT v_cliente_id
        FROM clientes
        WHERE email = dados.email;

        SELECT u.id, e.valor_diaria
        INTO STRICT v_unidade_id, v_valor_diaria
        FROM unidades_equipamento u
        JOIN equipamentos e
            ON e.id = u.equipamento_id
        WHERE e.nome = dados.equipamento
          AND u.status = 'DISPONIVEL'
          AND u.ativo = TRUE
        ORDER BY u.id
        LIMIT 1;

        v_data_inicial := CURRENT_DATE + dados.inicio;
        v_data_final := CURRENT_DATE + dados.fim;

        v_quantidade_dias :=
            v_data_final - v_data_inicial + 1;

        v_valor_total :=
            v_valor_diaria * v_quantidade_dias;

        -- Criar reserva

        INSERT INTO reservas (
            cliente_id,
            valor_total,
            data_inicial,
            data_final,
            status,
            data_criacao,
            data_atualizacao
        )
        VALUES (
            v_cliente_id,
            v_valor_total,
            v_data_inicial,
            v_data_final,
            dados.status,
            LEAST(
                CURRENT_TIMESTAMP,
                (v_data_inicial - 1)::TIMESTAMPTZ
            ),
            CURRENT_TIMESTAMP
        )
        RETURNING id INTO v_reserva_id;

        -- Criar item da reserva

        INSERT INTO itens_reserva (
            reserva_id,
            unidade_equipamento_id,
            valor_diaria,
            quantidade_dias,
            subtotal
        )
        VALUES (
            v_reserva_id,
            v_unidade_id,
            v_valor_diaria,
            v_quantidade_dias,
            v_valor_total
        )
        RETURNING id INTO v_item_reserva_id;

        -- Registrar retirada

        IF dados.status IN ('EM_ANDAMENTO', 'FINALIZADA')
        THEN

            v_data_retirada :=
                v_data_inicial + TIME '09:00';

            INSERT INTO retiradas (
                reserva_id,
                usuario_responsavel_id,
                data_hora_retirada,
                nome_recebedor,
                documento_recebedor,
                metodo_verificacao
            )
            SELECT
                v_reserva_id,
                v_usuario_id,
                v_data_retirada,
                nome_razao_social,
                documento,
                'PRESENCIAL'
            FROM clientes
            WHERE id = v_cliente_id
            RETURNING id INTO v_retirada_id;

            INSERT INTO itens_retirada (
                retirada_id,
                item_reserva_id,
                condicao_fisica,
                observacoes
            )
            VALUES (
                v_retirada_id,
                v_item_reserva_id,
                'SEM_DANOS_APARENTES',
                NULL
            );

        END IF;

        -- Atualizar unidade alugada

        IF dados.status = 'EM_ANDAMENTO'
        THEN

            UPDATE unidades_equipamento
            SET status = 'ALUGADO',
                data_atualizacao = CURRENT_TIMESTAMP
            WHERE id = v_unidade_id;

        END IF;

        -- Registrar devolução da reserva finalizada

        IF dados.status = 'FINALIZADA'
        THEN

            INSERT INTO devolucoes (
                reserva_id,
                usuario_responsavel_id,
                data_hora_devolucao
            )
            VALUES (
                v_reserva_id,
                v_usuario_id,
                v_data_final + TIME '15:00'
            )
            RETURNING id INTO v_devolucao_id;

            INSERT INTO itens_devolucao (
                devolucao_id,
                item_reserva_id,
                condicao_fisica,
                observacoes
            )
            VALUES (
                v_devolucao_id,
                v_item_reserva_id,
                'SEM_DANOS_APARENTES',
                NULL
            );

        END IF;

    END LOOP;

END $$;

-- ==================================================
-- UNIDADE EM MANUTENÇÃO
-- ==================================================

UPDATE unidades_equipamento
SET status = 'EM_MANUTENCAO',
    data_atualizacao = CURRENT_TIMESTAMP
WHERE id = (
    SELECT u.id
    FROM unidades_equipamento u
    JOIN equipamentos e
        ON e.id = u.equipamento_id
    WHERE e.nome = 'Placa compactadora'
      AND u.status = 'DISPONIVEL'
    ORDER BY u.id
    LIMIT 1
);

COMMIT;

-- ==================================================
-- CONFERÊNCIA DOS REGISTROS
-- ==================================================

SELECT 'Categorias' AS tabela, COUNT(*) AS quantidade
FROM categorias

UNION ALL

SELECT 'Equipamentos', COUNT(*)
FROM equipamentos

UNION ALL

SELECT 'Unidades', COUNT(*)
FROM unidades_equipamento

UNION ALL

SELECT 'Clientes', COUNT(*)
FROM clientes

UNION ALL

SELECT 'Reservas', COUNT(*)
FROM reservas

UNION ALL

SELECT 'Retiradas', COUNT(*)
FROM retiradas

UNION ALL

SELECT 'Devoluções', COUNT(*)
FROM devolucoes;