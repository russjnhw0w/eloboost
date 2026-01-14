# CS Eloboost Pro - TODO

## Banco de Dados e Estrutura
- [x] Criar tabela de serviços (ranks, preços)
- [x] Criar tabela de pedidos com status
- [x] Criar tabela de uploads de arquivos
- [x] Criar índices e relacionamentos
- [x] Atualizar ranks para FACEIT, GamersClub e Premier

## Landing Page e UI
- [x] Design gamer/cyberpunk com cores (roxo, ciano, neon)
- [x] Landing page com informações de serviços
- [x] Componente de seleção de ranks (atual e desejado)
- [x] Cálculo automático de preço
- [x] Formulário de pedido com validação

## Autenticação e Autorização
- [x] Separar roles (cliente e admin)
- [x] Proteger rotas administrativas
- [x] Implementar login/logout

## Pagamentos
- [x] Integrar Mercado Pago (substituir Stripe)
- [x] Criar checkout flow com Mercado Pago
- [ ] Webhook para confirmação de pagamento
- [ ] Atualizar status de pedido após pagamento

## Painel Administrativo
- [x] Listar todos os pedidos
- [x] Visualizar detalhes do pedido
- [x] Atualizar status do pedido
- [x] Marcar pedido como concluído
- [x] Dashboard com estatísticas

## Acompanhamento de Pedidos (Cliente)
- [x] Página de histórico de pedidos
- [x] Visualizar status do pedido
- [x] Visualizar detalhes do pedido

## Upload de Arquivos e Notificações
- [ ] Integrar S3 para upload
- [ ] Permitir upload de prints/comprovantes
- [x] Enviar notificação por email ao proprietário
- [x] Notificação automática ao criar pedido

## Testes e Deploy
- [ ] Testes de fluxo completo
- [ ] Verificar integração Stripe
- [ ] Testar upload de arquivos
- [ ] Testar notificações por email