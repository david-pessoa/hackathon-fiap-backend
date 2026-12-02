# API Back-end Resolve Aí

API REST responsável pelo back-end da plataforma Resolve Aí. A aplicação centraliza o cadastro, autenticação, gerenciamento de usuários, gerenciamento das ocorrências bem como do histórico de cada uma. O objetivo da aplicação é apoiar o registro e o acompanhamento de ocorrências em condomínios.

## Problema

Solicitações de manutenção e problemas em condomínios podem ser difíceis de organizar quando são tratados por canais dispersos, sem autenticação, categorização ou controle de acesso. Isso dificulta identificar quem abriu uma solicitação, quais pessoas podem administrar os dados, quem deve resolvê-la e como estruturar a evolução do atendimento.

## Solução

Foi construída uma API REST em Node.js e TypeScript com persistência em PostgreSQL. A API fornece autenticação por CPF e senha, mantém a sessão em cookie HttpOnly, aplica autorização por perfil e disponibiliza operações de usuários e categorias, incluindo upload e consulta de imagens de perfil.

O repositório representa a camada de back-end. O front-end Next.js e os serviços externos apresentados no material de arquitetura são componentes separados da solução.

## Responsabilidades

- Implementação da API back-end e da organização em rotas, controllers, services, repositories e entidades.
- Modelagem do banco de dados e criação das migrations com TypeORM.
- Implementação do cadastro, consulta, atualização e exclusão de usuários.
- Implementação do login, logout, identificação do usuário autenticado e proteção das rotas.
- Implementação do gerenciamento de categorias e das regras de autorização para gestores.
- Tratamento de upload, armazenamento e entrega de imagens de usuário.
- Disponibilização da documentação interativa da API via Swagger/OpenAPI.

Esta entrega é específica do back-end; responsabilidades de front-end, infraestrutura e serviços externos não estão implementadas neste repositório.

## Funcionalidades

- Autenticação por CPF e senha com senha criptografada usando bcrypt e sessão JWT em cookie HttpOnly.
- Consulta do usuário autenticado e encerramento de sessão.
- Cadastro de usuários solicitantes com dados pessoais e imagem de perfil.
- Listagem paginada, consulta, atualização e exclusão de usuários, com autorização para gestores.
- Upload e consulta da imagem de perfil de um usuário.
- Listagem e consulta de categorias para usuários autenticados.
- Criação, atualização e exclusão de categorias por usuários com perfil `MANAGER`.
- Validação de dados, prevenção de duplicidade de CPF/e-mail e tratamento centralizado de erros.
- Documentação interativa em `GET /docs`.

> Observação: o modelo de domínio já contém entidades relacionadas a ocorrências, comentários, histórico de status e pedidos de encerramento, mas as rotas desses módulos ainda não estão expostas pelo `src/app.ts`. A recuperação de senha também permanece como TODO nas rotas de autenticação.

## Tecnologias

- Node.js
- TypeScript
- Express 5
- PostgreSQL
- TypeORM
- JWT (`jsonwebtoken`)
- `bcryptjs`
- `multer` para upload de arquivos
- Swagger UI e OpenAPI 3
- Jest e Supertest para testes
- CORS e dotenv

## Arquitetura

O fluxo principal da aplicação é:

```text
Usuário / Front-end Next.js
          |
          | HTTPS + JSON / multipart
          v
API Express (rotas, controllers, middlewares)
          |
          +--> Services (regras de negócio)
          |        |
          |        v
          |   Repositories / TypeORM
          |        |
          |        v
          |   PostgreSQL
          |
          +--> JWT em cookie HttpOnly
          |
          +--> Swagger UI: /docs
```

No início da aplicação, o TypeORM inicializa a conexão com o PostgreSQL e executa as migrations pendentes. O middleware de autenticação valida o JWT e carrega o usuário; o middleware de autorização restringe operações administrativas ao perfil adequado.

## Como rodar

### Pré-requisitos

- Node.js 24 ou superior
- npm
- PostgreSQL em execução e um banco criado para a aplicação

### Instalação

```bash
npm install
cp .env.example .env
```

Preencha o arquivo `.env` com os dados do PostgreSQL e um segredo para o JWT. Depois, execute em modo de desenvolvimento:

```bash
npm run dev
```

O servidor inicia, por padrão, em `http://localhost:3000`. As migrations são executadas automaticamente na inicialização.

Para validar os tipos, gerar a versão compilada e executar em modo de produção:

```bash
npm run check
npm run build
npm start
```

Para executar os testes:

```bash
npm run test
```

Após iniciar a API, a documentação está disponível em [http://localhost:3000/docs](http://localhost:3000/docs).

## Variáveis de ambiente

Use o arquivo `.env.example` como base. Não versione o `.env` nem valores reais de segredo.

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=hackathon-fiap
JWT_SECRET=altere-este-segredo
JWT_EXPIRES_IN=1h
IS_PRODUCTION=false

AUTH_COOKIE_NAME=session
AUTH_COOKIE_MAX_AGE_MS=3600000
FRONTEND_URL=http://localhost:5173
```

`DB_HOST`, `DB_PORT`, `DB_USERNAME`, `DB_PASSWORD` e `DB_DATABASE` configuram a conexão com o PostgreSQL. `JWT_SECRET` assina os tokens de sessão e deve ser um valor forte em produção. `FRONTEND_URL` define a origem permitida pelo CORS.

## Decisões técnicas

- TypeScript foi adotado para aumentar a segurança durante a evolução da API e explicitar contratos entre camadas.
- Express foi utilizado pela simplicidade na criação das rotas e dos middlewares necessários ao projeto.
- TypeORM concentra o mapeamento objeto-relacional e permite versionar o schema por migrations, evitando depender de sincronização automática em produção.
- PostgreSQL foi escolhido por oferecer consistência transacional e bom suporte a relacionamentos entre usuários, perfis e categorias.
- JWT em cookie HttpOnly reduz a exposição do token a scripts do navegador. O uso de cookie exige configuração de CORS com credenciais e cuidados adicionais contra CSRF em uma futura publicação na internet.
- Senhas são armazenadas com hash bcrypt e nunca em texto puro.
- Imagens são armazenadas como `bytea` no PostgreSQL. Isso simplifica o escopo atual, mas pode aumentar o tamanho e a carga do banco; em escala maior, um armazenamento de objetos seria mais adequado.
- As migrations são executadas no início do servidor para facilitar o ambiente acadêmico/local. Em produção, esse passo deve ser controlado por um job ou pipeline de deploy.

Limitações atuais: não há docker-compose neste repositório, a recuperação de senha ainda não foi implementada e os módulos de ocorrências e comentários ainda precisam de suas rotas e serviços para completar o fluxo descrito no domínio.

## Melhorias futuras

- Implementar as rotas, serviços e regras de negócio de ocorrências, comentários, histórico de status, visualizações, dashboard e pedidos de encerramento.
- Implementar o fluxo de recuperação de senha com código temporário e envio de e-mail por um serviço dedicado.
- Adicionar validação de payloads com uma biblioteca de schemas e ampliar a cobertura de testes unitários e de integração.
- Adicionar Docker/Docker Compose para padronizar a execução da API e do PostgreSQL.
- Migrar imagens para armazenamento de objetos e persistir apenas metadados/URLs no banco.
- Adicionar observabilidade, logs estruturados, rate limiting, proteção CSRF para o fluxo baseado em cookies e configuração de secrets em ambiente de produção.
- Configurar pipeline de CI/CD com lint, testes, build e execução controlada das migrations.
