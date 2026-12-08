# BM-SITE-MELHORIAS-20261208 / DESIGN - pacote para TI

## Escopo
Previa visual mobile-first e especificacao de continuidade para a pagina "Saindo do Aluguel com Consorcio", reutilizando o site BM existente. Este pacote nao cria outro site, nao altera a home e nao cria uma rota de producao.

## Arquivos
- preview.html: previa responsiva; o formulario e demonstrativo e nao envia, grava ou armazena dados.
- creative-static.svg: direcao de criativo estatico com a mesma promessa e CTA da pagina.
- REEL-ALINHAMENTO.md: alinhamento do Reel gravado ao CTA e ao destino.
- COPY-MKT-v1.0.md: mapa de conteudo, campos e ressalvas.
- STATUS-DA-ENTREGA.md: limites e pendencias desta entrega.

## Identidade oficial
Usar a matriz existente em public/assets/bm-capital-logo-transparente.png. Nao redesenhar, recolorir ou deformar. Paleta: navy #071827, navy secundario #10283b, dourado #cba45e, marfim #f7f4ee. Tipografia existente: Arial/Helvetica e Georgia.

## Destino e infraestrutura
- Repositorio: brunomariano102-ctrl/SITE-BM-CAPITAL.
- Branch base: preparacao-publicacao.
- Rota proposta: /saindo-do-aluguel-com-consorcio.
- A arvore atual consultada nao contem essa rota. Este pacote e Design/documentacao, nao implementacao Next.js.
- Manter noindex/nofollow e protecao de preview ate os aceites e validacoes necessarios.

## Formulario - contrato visual, nao integracao
Campos: Nome; WhatsApp com DDD; Cidade; tipo de imovel; prazo pretendido. Checkbox de contato obrigatorio, inicialmente desmarcado, separado de qualquer autorizacao futura de marketing.
Nao solicitar CPF, RG, documentos, dados bancarios ou campo livre de informacoes financeiras. Nao enviar dados de formulario para URL, GA4, GTM, Pixel, logs comuns ou parametros de anuncio.
A previa local intercepta o submit e exibe aviso de que nada foi enviado. Nao substituir por WhatsApp como fallback e nao apresentar sucesso de lead nesta etapa.

## Integracao futura - criterios para TI
1. Reutilizar o projeto/site atual e a fila corporativa autorizada, sem Forms paralelo, checklist ou nova planilha real.
2. Resposta de sucesso somente apos gravacao duravel e releitura/confirmacao do recibo na fila.
3. ID estavel e idempotencia: dois envios concorrentes e reenvio apos perda de resposta devem resultar em uma unica linha/recibo.
4. Deduplicar por ID e, no CRM, verificar telefone normalizado + demanda antes de abrir novo negocio. Marketing faz o cadastro unico; Diretor valida visibilidade para Thali.
5. Falha de gravacao nao pode produzir mensagem de sucesso. Definir reprocessamento sem duplicar.
6. Preservar origem/UTMs sem incluir respostas, telefone ou outros dados pessoais na telemetria ou em plataformas de anuncios.
7. Consentimento para tratar o pedido deve ser separado de marketing. Recusa de marketing nao bloqueia atendimento; ausencia de pedido de contato impede inclusao comercial.
8. Testar apenas com caso ficticio isolado e autorizado; sem disparos a clientes.

A arquitetura tecnica de idempotencia/reserva transacional permanece descrita em BM-FUNIL-IMOV-PREVIA-NATIVA-V3-20261208.md; este pacote nao implementa essa arquitetura.

## Testes de Design
- Viewports 360x800, 390x844 e 430x932; desktop 1440px.
- Sem rolagem horizontal; CTA visivel; corpo confortavel; foco de teclado; labels e mensagens acessiveis.
- Validar campos obrigatorios, checkbox desmarcado e feedback de previa.
- Testar Safari/iOS real antes de aprovar a versao final; Chromium mobile nao substitui esse teste.

## Pendencias de material e aceite
- Revisao/aceite do Diretor sobre a copy MKT v1.0 e FAQ desta previa.
- Arquivo original aprovado do criativo estatico e versao final do Reel para confirmar o mesmo CTA e destino.
- O Reel existente tem fala de encerramento orientada ao direct; Marketing precisa aprovar cartela/legenda final com o CTA exato ou regravar o fechamento.
- Fotos autorizadas de Bruno/Thali, se forem usadas. Nao incluir nesta previa.
- Cases e depoimentos reais com autorizacao de uso. Nenhum foi inserido.
- Validacao do Aviso de Privacidade e do texto de consentimento pela responsavel competente.
- Prova TI da fila Google, recibo, deduplicacao, falha/reprocessamento e visibilidade no CRM antes de qualquer publicacao.

## Limites
Nao houve deploy, publicacao, alteracao de DNS, mudanca de conta/orcamento, criacao de campanha, ativacao de midia, coleta real, integracao Google/CRM, registro de lead ou alteracao de producao.