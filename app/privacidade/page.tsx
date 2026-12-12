import type { Metadata } from "next";
import { site } from "../../lib/site";
import { PRIVACY_NOTICE_DISPLAY_VERSION } from "../../lib/whatsapp";

export const metadata: Metadata = {
  title: "Aviso de Privacidade",
  description: `Aviso de Privacidade da ${site.legalName}.`,
  alternates: { canonical: "/privacidade" },
  openGraph: {
    title: "Aviso de Privacidade | BM Capital",
    description: `Aviso de Privacidade da ${site.legalName}.`,
    url: "/privacidade",
    locale: "pt_BR",
    type: "website",
  },
};
export default function Privacidade() {
  return (
    <main
      style={{
        maxWidth: 820,
        margin: "60px auto",
        padding: "0 24px 60px",
        fontFamily: "Arial, sans-serif",
        lineHeight: 1.8,
        color: "#172636",
      }}
    >
      <a href="/">← Voltar à BM Capital</a>
      <h1>Aviso de Privacidade</h1>
      <p>
        <strong>Versão:</strong> {PRIVACY_NOTICE_DISPLAY_VERSION}. Aviso aplicável ao
        site e aos canais de atendimento descritos abaixo.
      </p>
      <p>
        <strong>Aviso preliminar:</strong> a revisão jurídica profissional e a
        formalização dos prazos de retenção e descarte ainda estão pendentes.
      </p>
      <h2>1. Quem trata os dados</h2>
      <p>
        A {site.legalName}, CNPJ {site.cnpj}, com sede em {site.registeredAddress},
        é a controladora dos dados do atendimento descrito neste site.
      </p>
      <h2>2. Dados e finalidades</h2>
      <p>
        O pré-diagnóstico solicita primeiro nome, objetivo e prazo estimado.
        Esses dados são usados localmente no navegador para preparar uma
        mensagem de atendimento. Ao continuar, os dados preenchidos e suas
        escolhas compõem uma URL aberta no serviço WhatsApp. Você poderá revisar
        a mensagem antes de enviá-la à BM Capital. A abertura do serviço externo
        está sujeita também às práticas de privacidade do WhatsApp. Caso você
        decida enviar a mensagem,
        a BM Capital poderá usar o conteúdo e seu contato para responder à
        solicitação, realizar o diagnóstico consultivo e dar continuidade às
        providências que você pedir.
      </p>
      <p>
        Se você solicitou um retorno pelo formulário anteriormente disponível no topo do site, a BM Capital
        recebe o nome, e-mail e telefone que você enviar. A equipe autorizada
        usa esses dados para responder ao seu pedido, inclusive por telefone,
        WhatsApp ou e-mail. O Google Formulários processa e armazena as respostas
        na conta institucional da BM Capital, com acesso restrito. O pedido de
        retorno independe do envio de mensagem pelo WhatsApp e não autoriza
        comunicações promocionais. Os campos do pedido de retorno não são
        enviados ao Meta Pixel ou ao Google Analytics.
      </p>
      <p>
        Na página “Saindo do Aluguel com Consórcio”, o formulário solicita nome,
        WhatsApp, cidade, tipo de imóvel, prazo (opcional), valor aproximado do
        imóvel (opcional), entrada e parcela mensal. CPF e RG não são solicitados
        nessa etapa. Depois de enviar, os dados são registrados no Datta CRM e
        copiados para a planilha do Google Drive corporativo criada pela
        integração do Datta. O envio é separado da abertura do WhatsApp: a
        mensagem só é transmitida se você tocar em Enviar no próprio WhatsApp.
      </p>
      <p>
        Ao se inscrever para receber o checklist gratuito, você informa seu
        nome, e-mail e telefone ou WhatsApp. A BM Capital envia o checklist ao
        e-mail informado e, com a autorização de contato do formulário, pode
        usar os canais informados para entrar em contato com você após a inscrição.
        As respostas são processadas e armazenadas pelo Google Formulários na
        conta institucional da BM Capital, com acesso restrito. Os campos do
        cadastro não são enviados ao Meta Pixel ou ao Google Analytics.
      </p>
      <p>
        Para inscrições recebidas com o aceite anterior, a finalidade
        informada foi o envio do checklist. Você pode retirar a autorização
        de contato pelo e-mail indicado na seção de direitos dos titulares.
      </p>
      <h2>3. Bases legais</h2>
      <p>
        O atendimento solicitado poderá envolver procedimentos preliminares
        relacionados a contrato a pedido do titular ou outra base legal adequada
        ao caso, conforme a LGPD. O envio de comunicações promocionais
        opcionais, quando baseado em consentimento, depende de autorização
        específica, livre e revogável. A confirmação de leitura deste aviso não
        constitui consentimento geral.
      </p>
      <h2>4. Compartilhamento</h2>
      <p>
        Pessoas autorizadas da equipe interna da BM Capital poderão acessar os
        dados necessários para responder à sua solicitação. O atendimento poderá
        ser continuado pelo vendedor designado, inclusive por número próprio
        utilizado na atividade profissional, com identificação de sua atuação
        pela BM Capital. O encaminhamento para atendimento não representa
        autorização para futuras comunicações promocionais.
      </p>
      <p>
        Para a página “Saindo do Aluguel com Consórcio”, a BM Capital usa Datta
        CRM para receber e organizar as respostas e Google Planilhas para manter
        a cópia automática da fila de captação na conta corporativa. O acesso
        deve permanecer limitado às pessoas autorizadas para o atendimento.
      </p>
      <p>
        O preenchimento do formulário não autoriza o envio indiscriminado de
        dados a bancos, administradoras, seguradoras ou parceiros. Quando o
        andamento da solicitação exigir compartilhamento, a BM Capital deverá
        informar os destinatários ou categorias pertinentes, a finalidade e a
        base legal aplicável, solicitando consentimento específico quando
        exigido. O WhatsApp possui suas próprias práticas de tratamento de
        dados.
      </p>
      <h2>5. Armazenamento e retenção</h2>
      <p>
        No formulário geral de pré-diagnóstico do site, os dados ainda são
        usados localmente para preparar a mensagem do WhatsApp. Já na página
        “Saindo do Aluguel com Consórcio”, o envio é armazenado no Datta CRM e
        copiado automaticamente para a planilha corporativa vinculada. A planilha
        é um registro separado: apagar um lead do Datta não apaga a linha que já
        foi exportada. O acesso e a retenção dessas duas cópias precisam ser
        administrados pela BM Capital.
      </p>
      <p>
        As regras de retenção e descarte de registros, conversas e backups ainda
        precisam ser formalizadas. A hospedagem Vercel pode processar registros
        técnicos de acesso, como endereço IP, URL e informações do navegador,
        para entregar e proteger o site. O formulário não inclui os dados
        preenchidos na URL das páginas da BM Capital. O encaminhamento desses
        leads ao CotaMembers ainda será feito por processo manual ou por agente
        quando configurado; essa passagem entre CRMs não está automatizada nesta
        publicação.
      </p>
      <h2>6. Direitos dos titulares</h2>
      <p>
        Você pode solicitar informações sobre tratamento, acesso, correção,
        eliminação quando cabível, informações sobre compartilhamento e
        revogação de consentimentos. Envie sua solicitação para{" "}
        <a href="mailto:bmcapitalsolucoes@gmail.com">
          bmcapitalsolucoes@gmail.com
        </a>
        . Você também pode pedir a revogação de marketing ao vendedor que o
        estiver atendendo. Os pedidos serão encaminhados à coordenação
        responsável da BM Capital para tratamento nos canais envolvidos. A
        recusa de marketing não impede o atendimento solicitado. O exercício de
        direitos observará os requisitos e exceções previstos em lei.
      </p>
      <h2>7. Cookies e tecnologias</h2>
      <p>
        As preferências de análise de visitas e publicidade são opcionais e
        independentes da autorização para receber mensagens comerciais.
        Tecnologias opcionais só podem ser carregadas após a escolha
        correspondente. Consulte as finalidades, fornecedores, prazos
        e mecanismos de retirada em <a href="/cookies">Cookies e preferências</a>.
        O Google Analytics 4, via Tag Manager, mede visitas e etapas até o WhatsApp
        com autorização para análise. O Meta Pixel registra visitas públicas
        com autorização para publicidade, respeitando as restrições para serviços
        financeiros. Com essa permissão, a página Saindo do Aluguel também sinaliza à Meta a conclusão do pedido (Lead), sem transmitir as respostas. Eventos personalizados do formulário na Meta permanecem
        desabilitados nesta etapa. Não enviamos os dados preenchidos no
        pré-diagnóstico a essas ferramentas. As escolhas anteriores à ativação
        não são reaproveitadas; você pode recusar ou retirar cada categoria.
      </p>
      <h2>8. Atualizações</h2>
      <p>
        O aviso poderá ser atualizado para refletir novas funcionalidades,
        integrações e exigências legais. A versão publicada deverá corresponder
        aos tratamentos efetivamente realizados.
      </p>
      <p>
        <a href="/">Voltar ao site</a>
      </p>
    </main>
  );
}
