# Project memory

## Product intent & audience

- **Ninho** — app (Next.js) para encontrar e contratar babás: perfis de babás com bio, especialidades, agenda semanal, avaliações, filtros e selos de verificação; favoritos, chat e solicitações de contratação (data, período, horas, status).
- Público: pais/responsáveis buscando cuidados infantis; inclui área "Meu perfil" do usuário.
- Idioma da interface: português (Brasil).
- Catálogo inicial: 4 babás (Camila, Juliana, Beatriz, Renata).

## Brand personality & voice

- Tom acolhedor, próximo e confiante — apropriado a um serviço de cuidado infantil.

## Visual design & UX direction

- Dados antes em memória do navegador foram migrados para persistência real (Supabase); UX deve refletir estado persistente (conversas, favoritos e solicitações sobrevivem a reload).

## Decisions, constraints & rationale

- Backend: Supabase (cliente já configurado no projeto).
- Tabelas: `nannies` (incl. agenda semanal, filtros, verificação), `favorites`, `chat_messages` (inclui respostas automáticas), `hire_requests` (data, período, horas, status), `reviews`, `availability_days` (com relacionamentos).
- RLS ativado em todas as tabelas; anon key permite leitura dos dados de babás.
- Store do app reescrita para carregar/salvar no Supabase em vez de memória local.
- Deploy: corrigido lockfile pnpm desatualizado (regeneração após adicionar `@supabase/supabase-js`); manter lockfile sincronizado com `package.json` ao adicionar dependências.
- Cliente Supabase tornou-se lazy (inicialização só no uso, não no import) para não quebrar a prerenderização estática no build, onde as credenciais não estão presentes.

## Open questions & assumptions

- Autenticação de usuários ainda não definida (RLS atual parece permitir leitura anônima; escrita possivelmente sem usuário identificado).
- Pagamento/fluxo pós-contratação não abordado.
- Catálogo de babás fixo/seed — origem de novos cadastros indefinida.
- Se as credenciais do Supabase não estiverem configuradas no ambiente de deploy, as páginas que exigem o banco podem não funcionar em runtime apesar do build passar.