# CS Eloboost Pro 🎮

Uma plataforma profissional de eloboost para Counter-Strike com integração **Mercado Pago**, design cyberpunk e suporte para **FACEIT**, **GamersClub** e **Premier**.

## 🚀 Características

- ✅ **Landing page** com design gamer/cyberpunk (roxo, ciano, neon)
- ✅ **Sistema de seleção de ranks** com cálculo automático de preço
- ✅ **Integração Mercado Pago** para pagamentos seguros
- ✅ **Painel administrativo** para gerenciar pedidos
- ✅ **Página de acompanhamento** de pedidos para clientes
- ✅ **Autenticação OAuth** com separação de roles (cliente/admin)
- ✅ **Notificações automáticas** por email ao proprietário
- ✅ **Upload de arquivos** para S3
- ✅ **Testes unitários** com Vitest

## 🏆 Ranks Suportados

### FACEIT
- Levels 1-10

### GamersClub
- Bronze, Silver, Gold, Platinum, Diamond

### Premier
- Bronze, Silver, Gold, Elite

## 💻 Stack Tecnológico

- **Frontend**: React 19 + Tailwind CSS 4 + Vite
- **Backend**: Express 4 + tRPC 11
- **Database**: MySQL/TiDB com Drizzle ORM
- **Pagamentos**: Mercado Pago SDK
- **Autenticação**: Manus OAuth
- **Storage**: AWS S3
- **Testes**: Vitest

## 📦 Instalação

### Pré-requisitos
- Node.js 22+
- pnpm 10+
- MySQL/TiDB

### Setup

1. **Clone o repositório**
```bash
git clone https://github.com/russjnhw0w/eloboost.git
cd eloboost
```

2. **Instale as dependências**
```bash
pnpm install
```

3. **Configure as variáveis de ambiente**
```bash
cp .env.example .env
# Edite .env com suas credenciais
```

Variáveis necessárias:
- `DATABASE_URL` - Conexão MySQL/TiDB
- `MERCADOPAGO_ACCESS_TOKEN` - Token Mercado Pago
- `JWT_SECRET` - Secret para sessões
- `VITE_APP_URL` - URL da aplicação

4. **Execute as migrações do banco**
```bash
pnpm db:push
```

5. **Popule o banco com dados iniciais**
```bash
npx tsx server/seed.ts
```

6. **Inicie o servidor de desenvolvimento**
```bash
pnpm dev
```

A aplicação estará disponível em `http://localhost:3000`

## 🧪 Testes

Execute os testes unitários:
```bash
pnpm test
```

## 📁 Estrutura do Projeto

```
├── client/                 # Frontend React
│   ├── src/
│   │   ├── pages/         # Páginas da aplicação
│   │   ├── components/    # Componentes reutilizáveis
│   │   ├── lib/           # Utilitários e configurações
│   │   └── index.css      # Estilos globais
│   └── public/            # Ativos estáticos
├── server/                # Backend Express + tRPC
│   ├── routers/           # Procedures tRPC
│   ├── db.ts              # Helpers de banco de dados
│   ├── mercadopago.ts     # Integração Mercado Pago
│   └── seed.ts            # Script de seed
├── drizzle/               # Schema e migrações
├── shared/                # Código compartilhado
└── package.json           # Dependências do projeto
```

## 🔑 Variáveis de Ambiente

```env
# Database
DATABASE_URL=mysql://user:password@host:3306/eloboost

# Mercado Pago
MERCADOPAGO_ACCESS_TOKEN=your_token_here

# Authentication
JWT_SECRET=your_jwt_secret_here

# Application
VITE_APP_URL=http://localhost:3000
VITE_APP_TITLE=CS Eloboost Pro

# OAuth (Manus)
VITE_APP_ID=your_app_id
OAUTH_SERVER_URL=https://api.manus.im
```

## 🛠️ Desenvolvimento

### Adicionar Nova Página

1. Crie o arquivo em `client/src/pages/NomePagina.tsx`
2. Adicione a rota em `client/src/App.tsx`
3. Use os hooks do tRPC para comunicação com backend

### Adicionar Novo Procedure tRPC

1. Crie o arquivo em `server/routers/feature.ts`
2. Implemente os procedures
3. Importe em `server/routers.ts`
4. Use no frontend com `trpc.feature.useQuery/useMutation()`

### Adicionar Tabela ao Banco

1. Edite `drizzle/schema.ts`
2. Execute `pnpm db:push`
3. Implemente helpers em `server/db.ts`

## 📝 Funcionalidades em Desenvolvimento

- [ ] Webhook de confirmação de pagamento Mercado Pago
- [ ] Upload de prints/comprovantes para S3
- [ ] Sistema de avaliações de clientes
- [ ] Dashboard com analytics
- [ ] Suporte a múltiplos idiomas (i18n)

## 🤝 Contribuindo

1. Faça um Fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.

## 📞 Suporte

Para suporte, abra uma issue no repositório ou entre em contato através do email.

---

**Desenvolvido com ❤️ para a comunidade de Counter-Strike**
