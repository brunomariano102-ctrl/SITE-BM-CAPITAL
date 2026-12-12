import type { Metadata } from "next";
import { SiteFooter } from "../../components/home/site-footer";
import { SiteHeader } from "../../components/home/site-header";
import { DattaForm } from "../../components/lead/datta-form";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Saindo do Aluguel com Consórcio",
  description:
    "Solicite o contato de um especialista da BM Capital para conversar sobre a compra de um imóvel para morar.",
  alternates: { canonical: "/saindo-do-aluguel-com-consorcio" },
  openGraph: {
    title: "Saindo do Aluguel com Consórcio | BM Capital",
    description:
      "Converse com a BM Capital sobre o imóvel que deseja comprar e o que cabe no seu orçamento.",
    url: "/saindo-do-aluguel-com-consorcio",
    locale: "pt_BR",
    type: "website",
  },
};

export default function SaindoDoAluguelComConsorcio() {
  return (
    <>
      <SiteHeader home={false} />
      <main className={styles.page} id="inicio">
        <section className={styles.hero}>
          <div className={`wrap ${styles.heroInner}`}>
            <p className={styles.eyebrow}>PLANEJAMENTO PARA MORAR</p>
            <h1>Seu próximo endereço pode ser seu.</h1>
            <p>
              Quer sair do aluguel e comprar um imóvel para morar? A BM Capital
              ajuda você a avaliar caminhos e a montar uma estratégia para a
              compra. A conversa começa pelo imóvel que você procura, pelo prazo
              e pelo que cabe no seu orçamento.
            </p>
            <div className={styles.actions}>
              <a className="btn" href="#contato">
                Solicite o contato de um especialista
              </a>
            </div>
          </div>
        </section>

        <section className={styles.contentSection}>
          <div className="wrap">
            <h2>Comece pelo seu objetivo</h2>
            <p>
              A primeira conversa parte do imóvel que você quer comprar e do
              valor que cabe no seu orçamento. Com essas respostas, a BM ajuda
              você a avaliar se o consórcio faz sentido e quais caminhos vale
              comparar.
            </p>
            <p>
              Esta página é para quem quer comprar um imóvel para morar. A
              compra para renda ou formação de patrimônio é tratada em outro
              atendimento.
            </p>
          </div>
        </section>

        <section className={styles.contentSection}>
          <div className="wrap">
            <h2>Como funciona o atendimento</h2>
            <p>
              Do primeiro contato ao próximo passo, a conversa segue o Método
              BM:
            </p>
            <ol className={styles.steps}>
              <li>
                <strong>Base</strong>Entendemos seu momento, o prazo da mudança
                e o valor que cabe no mês.
              </li>
              <li>
                <strong>Mapa</strong>Identificamos os caminhos que vale comparar
                para comprar o imóvel.
              </li>
              <li>
                <strong>Estratégia</strong>Se o consórcio fizer sentido,
                avaliamos as condições e como elas afetam seu plano.
              </li>
              <li>
                <strong>Movimento</strong>Se decidir avançar, orientamos os
                próximos passos e o que conferir antes de contratar.
              </li>
              <li>
                <strong>Acompanhamento</strong>Revisamos o plano com você se o
                prazo, o orçamento ou o objetivo mudar.
              </li>
            </ol>
          </div>
        </section>

        <section className={styles.contactSection} id="contato">
          <div className="wrap">
            <h2>Solicite o contato de um especialista</h2>
            <p>
              Preencha o formulário para registrar seu pedido. Nome, WhatsApp,
              cidade, objetivo, valor disponível para entrada e parcela mensal
              são solicitados para o primeiro atendimento. O valor aproximado
              do imóvel é opcional. Não pedimos CPF ou RG nesta etapa.
            </p>
            <DattaForm />
            <p className={styles.notice}>
              Ao enviar, os dados ficam registrados no Datta CRM e são copiados
              para uma planilha corporativa criada pela integração do Datta.
              Consulte o{" "}
              <a href="/privacidade" target="_blank" rel="noopener noreferrer">
                Aviso de Privacidade
              </a>
              . Depois do envio, você poderá abrir o WhatsApp com uma mensagem
              preparada. Ela só será enviada se você tocar em Enviar.
            </p>
          </div>
        </section>

        <section className={`${styles.contentSection} ${styles.faq}`}>
          <div className="wrap">
            <h2>Dúvidas frequentes</h2>
            <details>
              <summary>Preciso ter dinheiro guardado para dar lance?</summary>
              <p>
                Não é obrigatório dar lance para participar dos sorteios. Se
                tiver reserva, você pode ofertar um lance com recursos próprios.
                Nos grupos que permitem lance embutido, você pode usar parte da
                carta para ofertar; se o lance vencer, esse valor é descontado
                do crédito disponível para a compra. Alguns grupos permitem
                combinar as duas formas.
              </p>
            </details>
            <details>
              <summary>Quais são as formas de disputar um lance?</summary>
              <p>
                No lance livre, você escolhe a oferta dentro das regras do
                grupo. No lance fixo, quando disponível, o percentual é definido
                pelo grupo.
              </p>
            </details>
            <details>
              <summary>Tem data certa para receber a carta?</summary>
              <p>
                A contemplação acontece por sorteio ou lance, conforme as regras
                do grupo, sem data garantida.
              </p>
            </details>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
