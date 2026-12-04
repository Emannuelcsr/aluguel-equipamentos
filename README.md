# Sistema de Aluguel de Equipamentos

Sistema Full Stack desenvolvido para gerenciar as operações de uma empresa de aluguel de equipamentos.

A aplicação permite controlar clientes, usuários, equipamentos, unidades de equipamentos, reservas, retiradas, devoluções e disponibilidade para locação.

O projeto utiliza Java 21, Spring Boot, Angular e PostgreSQL, com autenticação JWT, controle de acesso por perfil, testes automatizados e execução completa utilizando Docker Compose.

## Objetivo do projeto

Desenvolver uma aplicação que simule as necessidades reais de uma empresa de aluguel de equipamentos, aplicando boas práticas de desenvolvimento, segurança, organização de código e implementação de regras de negócio.

## Tecnologias utilizadas

### Backend

- Java 21
- Spring Boot 4.1.1
- Spring Data JPA
- Spring Security
- JWT
- BCrypt
- Hibernate
- Bean Validation
- Flyway
- Maven
- Swagger / OpenAPI

### Frontend

- Angular
- TypeScript
- HTML5
- SCSS
- Reactive Forms
- RxJS
- Lazy Loading
- Ngx-mask

### Banco de dados

- PostgreSQL 18.6

### Testes automatizados

- JUnit
- Mockito
- MockMvc

### Infraestrutura e ferramentas

- Docker
- Docker Compose
- Nginx
- Git
- GitHub

### Integrações externas

- ViaCEP para consulta e preenchimento de endereços.

## Arquitetura do sistema

O projeto utiliza uma arquitetura de monólito modular, com o backend organizado em módulos de negócio independentes em suas responsabilidades.

Cada módulo possui suas próprias classes de entidade, repository, service, controller, DTOs e exceções, conforme suas necessidades.

### Comunicação entre os serviços

```mermaid
flowchart TD
    A[Angular + Nginx]
    B[Spring Boot - Java 21]
    C[(PostgreSQL)]
    D[ViaCEP]

    A <-->|REST API / JWT| B
    B <-->|JPA / Hibernate| C
    B <-->|HTTP| D
```

O Docker Compose gerencia a construção e a execução dos três containers: frontend, backend e banco de dados.

### Módulos de negócio

- Autenticação
- Usuários
- Clientes
- Categorias
- Equipamentos
- Unidades de equipamentos
- Reservas
- Retiradas
- Devoluções

A organização modular facilita a manutenção, a implementação de novas funcionalidades e uma futura evolução para uma arquitetura de microsserviços.

## Funcionalidades implementadas

### Autenticação e usuários

- Login com autenticação JWT.
- Controle de acesso por perfil.
- Cadastro e gerenciamento de usuários.
- Alteração e redefinição de senhas.
- Ativação e desativação de usuários.

### Clientes

- Cadastro de pessoas físicas e jurídicas.
- Validação de CPF e CNPJ.
- Consulta automática de endereço pelo ViaCEP.
- Edição, consulta e listagem paginada.
- Ativação e desativação de clientes.

### Categorias e equipamentos

- Cadastro e gerenciamento de categorias.
- Cadastro de equipamentos e valores de locação.
- Controle individual das unidades de equipamentos.
- Controle de disponibilidade e manutenção.
- Consulta dos dados do aluguel em andamento.

### Reservas

- Criação de reservas.
- Verificação de disponibilidade por período.
- Prevenção de conflitos entre reservas.
- Cálculo automático do valor da locação.
- Aprovação, rejeição e cancelamento.

### Retiradas

- Registro de retirada dos equipamentos.
- Identificação do responsável pelo recebimento.
- Verificação da autorização.
- Registro das condições físicas dos equipamentos.
- Atualização automática do status da reserva e das unidades.

### Devoluções

- Registro de devolução dos equipamentos.
- Verificação das condições físicas na devolução.
- Atualização da disponibilidade das unidades.
- Encaminhamento de unidades para manutenção, quando necessário.
- Finalização da reserva.

## Principais regras de negócio

### Reservas

- O cliente deve estar ativo.
- O período da reserva deve ser válido.
- Uma unidade não pode possuir reservas conflitantes.
- O valor da locação é calculado automaticamente.
- Somente administradores podem aprovar, rejeitar ou cancelar reservas.

### Retiradas

- Somente reservas aprovadas podem ter retiradas registradas.
- A retirada deve respeitar o período da reserva.
- Todas as unidades devem estar disponíveis e ativas.
- A retirada deve contemplar todos os itens da reserva.
- A autorização e o recebimento devem ser confirmados.
- Cada reserva permite apenas uma retirada.

### Devoluções

- Somente reservas em andamento podem ser devolvidas.
- A devolução deve contemplar todos os itens retirados.
- As condições físicas das unidades devem ser registradas.
- Unidades que necessitam de manutenção ficam indisponíveis.
- Cada reserva permite apenas uma devolução.
- O registro da devolução finaliza a reserva.

## Segurança

A aplicação utiliza Spring Security com autenticação JWT e controle de acesso baseado em perfis.

### Medidas de segurança implementadas

- Autenticação Stateless.
- Hash de senhas com BCrypt.
- Assinatura e validação de tokens JWT com HS256.
- Validação do tamanho mínimo da chave secreta JWT.
- Bloqueio de usuários inativos.
- Controle de acesso aos endpoints por perfil.
- Bloqueio de endpoints não autorizados por padrão.
- Proteção de credenciais por variáveis de ambiente.
- Restrição do acesso externo às portas do backend e do banco.
- Execução do backend no Docker com usuário não root.

### Perfis de acesso

| Permissão | Administrador | Funcionário |
|---|---|---|
| Gerenciar usuários | Sim | Não |
| Cadastrar e editar clientes | Sim | Sim |
| Ativar e desativar clientes | Sim | Não |
| Gerenciar categorias | Sim | Não |
| Gerenciar equipamentos | Sim | Não |
| Criar reservas | Sim | Sim |
| Aprovar, rejeitar e cancelar reservas | Sim | Não |
| Registrar retiradas | Sim | Sim |
| Registrar devoluções | Sim | Sim |
| Operar manutenção | Sim | Sim |
| Consultar aluguel atual | Sim | Sim |

## Testes automatizados

O projeto possui uma suíte de 328 testes automatizados no backend, validada com Java 21.

### Ferramentas utilizadas

- JUnit
- Mockito
- MockMvc

### Cenários testados

- Regras de negócio.
- Validação de dados.
- Operações de cadastro e atualização.
- Tratamento de exceções.
- Autenticação e autorização.
- Conflitos de períodos de reservas.
- Operações de retirada e devolução.

## Execução do projeto

O sistema possui configuração completa com Docker Compose, permitindo a construção e execução do frontend, backend e banco de dados de forma integrada.

### Pré-requisitos

- Docker
- Docker Compose

### Configuração

Na pasta `backend/aluguel-equipamentos-api`, criar um arquivo `.env` utilizando o `.env.example` como referência.

Preencher as variáveis de ambiente com as credenciais do banco de dados, os dados do administrador inicial e uma chave JWT aleatória de, no mínimo, 32 bytes, codificada em Base64.

### Inicialização

```bash
docker compose up --build -d
```

### Endereços da aplicação

| Serviço | Endereço |
|---|---|
| Frontend | http://localhost:4200 |
| Backend | http://localhost:8080 |
| Swagger | http://localhost:8080/swagger-ui.html |
| PostgreSQL | localhost:5433 |

## Desempenho do frontend

Implementação de Lazy Loading nas rotas do Angular, permitindo o carregamento dos componentes sob demanda e reduzindo o tamanho do bundle inicial da aplicação.

## Melhorias futuras

O projeto foi estruturado para permitir a evolução gradual de suas funcionalidades e arquitetura.

### Novas funcionalidades planejadas

- Gestão financeira.
- Controle de pagamentos e cobranças.
- Cálculo de multas por atraso.
- Histórico de manutenções.
- Relatórios gerenciais.
- Dashboard com indicadores operacionais.

### Evolução arquitetural

- Implementação de um microsserviço financeiro.
- Comunicação assíncrona utilizando RabbitMQ.
- Arquitetura orientada a eventos.
- Tratamento de falhas e idempotência.
- Integração contínua e entrega contínua (CI/CD).

## Demonstração do sistema

### Login

![Tela de login](docs/images/login.png)

### Gerenciamento de clientes

![Listagem de clientes](docs/images/clientes.png)

### Gerenciamento de equipamentos

![Listagem de equipamentos](docs/images/equipamentos.png)

### Detalhes de uma unidade alugada

![Unidade alugada](docs/images/unidade-alugada.png)

### Cadastro de reserva

![Cadastro de reserva](docs/images/cadastro-reserva.png)

### Detalhes da reserva

![Detalhes da reserva](docs/images/detalhes-reserva.png)

### Registro de retirada

![Registro de retirada](docs/images/cadastro-retirada.png)

### Registro de devolução

![Registro de devolução](docs/images/cadastro-devolucao.png)


## Dados de demonstração

O projeto disponibiliza um script SQL opcional para popular
o banco de dados com registros fictícios.

Arquivo: `docs/sql/dados-demonstracao.sql`

O script inclui:

- 10 clientes;
- 6 categorias;
- 12 equipamentos;
- 36 unidades de equipamentos;
- 6 reservas em diferentes situações;
- 2 retiradas;
- 1 devolução.

Para utilizá-lo, o sistema deve ter sido inicializado,
com as migrations aplicadas e um administrador ativo.

Execute o script em um banco de demonstração sem registros
operacionais.

O script possui uma proteção contra a duplicação de dados.