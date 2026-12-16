import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { PrivacyPreferencesButton } from "./PrivacyPreferencesButton";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Como a AragãoDev trata dados pessoais e utiliza cookies de análise (Google Analytics) neste site, conforme a LGPD.",
  alternates: { canonical: "/privacidade" },
};

const UPDATED = "16 de dezembro de 2026";

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-16 sm:py-24">
      <Link href="/" className="text-sm text-[#ff7a18] underline underline-offset-2">
        ← Voltar ao site
      </Link>
      <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">Política de Privacidade</h1>
      <p className="mt-2 text-sm text-muted">Última atualização: {UPDATED}</p>

      <div className="mt-10 space-y-8 text-[15px] leading-relaxed text-foreground/85">
        <section>
          <h2 className="mb-2 text-xl font-semibold text-foreground">1. Quem somos</h2>
          <p>
            {SITE_NAME} é uma empresa de desenvolvimento de software com sede comercial em Feira de Santana, Bahia,
            responsável por este site ({SITE_URL}/). Contato para assuntos de privacidade:{" "}
            <a className="text-[#ff7a18] underline" href="mailto:contato@aragaodev.com">contato@aragaodev.com</a>.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-xl font-semibold text-foreground">2. Quais dados tratamos</h2>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              <strong>Dados de navegação (somente com o seu consentimento):</strong> por meio do Google Analytics 4,
              coletamos informações estatísticas de uso, como páginas visitadas, tipo de dispositivo e navegador,
              localização aproximada e cliques em contatos (WhatsApp, e-mail e link do ARGO PDV).
            </li>
            <li>
              <strong>Dados que você nos envia:</strong> ao entrar em contato pelo WhatsApp ou por e-mail, tratamos os
              dados que você informar (por exemplo, nome e mensagem) apenas para responder à sua solicitação. O
              WhatsApp e o e-mail são serviços de terceiros, com políticas próprias.
            </li>
            <li>
              <strong>Preferências do site:</strong> guardamos no seu navegador o idioma, o tema e a sua escolha sobre cookies.
            </li>
          </ul>
        </section>
        <section>
          <h2 className="mb-2 text-xl font-semibold text-foreground">3. Cookies e consentimento</h2>
          <p>
            Os cookies de análise do Google Analytics só são ativados depois que você clica em “Aceitar” no aviso
            exibido no site. Se você clicar em “Recusar”, nenhum script do Google Analytics é carregado. Você pode
            mudar de ideia a qualquer momento:
          </p>
          <div className="mt-3">
            <PrivacyPreferencesButton />
          </div>
        </section>
        <section>
          <h2 className="mb-2 text-xl font-semibold text-foreground">4. Finalidade e base legal</h2>
          <p>
            Usamos os dados de análise para entender o uso do site e melhorar sua experiência (base legal: consentimento,
            art. 7º, I, da LGPD). Os dados de contato são usados para atender seu pedido (execução de procedimentos
            preliminares a contrato, art. 7º, V, e legítimo interesse, art. 7º, IX).
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-xl font-semibold text-foreground">5. Compartilhamento</h2>
          <p>
            Os dados de análise são processados pelo Google (Google LLC), que pode armazená-los fora do Brasil. Não
            vendemos dados pessoais. Podemos compartilhar informações quando exigido por lei.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-xl font-semibold text-foreground">6. Seus direitos</h2>
          <p>
            Nos termos da LGPD, você pode solicitar confirmação de tratamento, acesso, correção, anonimização ou
            eliminação de dados, portabilidade e a revogação do consentimento. Escreva para{" "}
            <a className="text-[#ff7a18] underline" href="mailto:contato@aragaodev.com">contato@aragaodev.com</a>.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-xl font-semibold text-foreground">7. Alterações</h2>
          <p>Esta política pode ser atualizada. A data da última revisão está no topo desta página.</p>
        </section>
      </div>
    </main>
  );
}
