import type { Metadata } from "next";
import { cookies } from "next/headers";
import Link from "next/link";
import { parseLocale, type Locale } from "@/lib/i18n";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { PrivacyPreferencesButton } from "./PrivacyPreferencesButton";

const MAIL = "contato@aragaodev.com";

type Section = { title: string; body?: React.ReactNode; list?: React.ReactNode[] };

function mail() {
  return (
    <a className="text-[#ff7a18] underline" href={`mailto:${MAIL}`}>
      {MAIL}
    </a>
  );
}

const content: Record<
  Locale,
  { title: string; description: string; back: string; updatedLabel: string; updated: string; sections: Section[] }
> = {
  pt: {
    title: "Política de Privacidade",
    description:
      "Como a AragãoDev trata dados pessoais e utiliza cookies de análise (Google Analytics) neste site, conforme a LGPD.",
    back: "← Voltar ao site",
    updatedLabel: "Última atualização",
    updated: "16 de dezembro de 2026",
    sections: [
      {
        title: "1. Quem somos",
        body: (
          <>
            {SITE_NAME} é uma empresa de desenvolvimento de software com sede comercial em Feira de Santana, Bahia,
            responsável por este site ({SITE_URL}/). Contato para assuntos de privacidade: {mail()}.
          </>
        ),
      },
      {
        title: "2. Quais dados tratamos",
        list: [
          <>
            <strong>Dados de navegação (somente com o seu consentimento):</strong> por meio do Google Analytics 4,
            coletamos informações estatísticas de uso, como páginas visitadas, tipo de dispositivo e navegador,
            localização aproximada e cliques em contatos (WhatsApp, e-mail e link do ARGO PDV).
          </>,
          <>
            <strong>Dados que você nos envia:</strong> ao entrar em contato pelo WhatsApp ou por e-mail, tratamos os
            dados que você informar (por exemplo, nome e mensagem) apenas para responder à sua solicitação. O WhatsApp e
            o e-mail são serviços de terceiros, com políticas próprias.
          </>,
          <>
            <strong>Preferências do site:</strong> guardamos no seu navegador o idioma, o tema e a sua escolha sobre
            cookies.
          </>,
        ],
      },
      {
        title: "3. Cookies e consentimento",
        body: (
          <>
            Os cookies de análise do Google Analytics só são ativados depois que você clica em “Aceitar” no aviso exibido
            no site. Se você clicar em “Recusar”, nenhum script do Google Analytics é carregado. Você pode mudar de ideia
            a qualquer momento:
          </>
        ),
      },
      {
        title: "4. Finalidade e base legal",
        body: (
          <>
            Usamos os dados de análise para entender o uso do site e melhorar sua experiência (base legal: consentimento,
            art. 7º, I, da LGPD). Os dados de contato são usados para atender seu pedido (execução de procedimentos
            preliminares a contrato, art. 7º, V, e legítimo interesse, art. 7º, IX).
          </>
        ),
      },
      {
        title: "5. Compartilhamento",
        body: (
          <>
            Os dados de análise são processados pelo Google (Google LLC), que pode armazená-los fora do Brasil. Não
            vendemos dados pessoais. Podemos compartilhar informações quando exigido por lei.
          </>
        ),
      },
      {
        title: "6. Seus direitos",
        body: (
          <>
            Nos termos da LGPD, você pode solicitar confirmação de tratamento, acesso, correção, anonimização ou
            eliminação de dados, portabilidade e a revogação do consentimento. Escreva para {mail()}.
          </>
        ),
      },
      {
        title: "7. Alterações",
        body: <>Esta política pode ser atualizada. A data da última revisão está no topo desta página.</>,
      },
    ],
  },
  en: {
    title: "Privacy Policy",
    description:
      "How AragãoDev handles personal data and uses analytics cookies (Google Analytics) on this website, in line with Brazil's LGPD.",
    back: "← Back to site",
    updatedLabel: "Last updated",
    updated: "December 16, 2026",
    sections: [
      {
        title: "1. Who we are",
        body: (
          <>
            {SITE_NAME} is a software development company headquartered in Feira de Santana, Bahia, Brazil, and is
            responsible for this website ({SITE_URL}/). Privacy contact: {mail()}.
          </>
        ),
      },
      {
        title: "2. What data we process",
        list: [
          <>
            <strong>Browsing data (only with your consent):</strong> through Google Analytics 4 we collect statistical
            usage information such as pages visited, device and browser type, approximate location and clicks on
            contact links (WhatsApp, email and the ARGO PDV link).
          </>,
          <>
            <strong>Data you send us:</strong> when you contact us via WhatsApp or email, we process the information you
            provide (for example, your name and message) only to answer your request. WhatsApp and email are third-party
            services with their own policies.
          </>,
          <>
            <strong>Site preferences:</strong> we store your language, theme and cookie choice in your browser.
          </>,
        ],
      },
      {
        title: "3. Cookies and consent",
        body: (
          <>
            Google Analytics cookies are only enabled after you click “Accept” in the notice shown on the site. If you
            click “Decline”, no Google Analytics script is loaded. You can change your mind at any time:
          </>
        ),
      },
      {
        title: "4. Purpose and legal basis",
        body: (
          <>
            We use analytics data to understand how the site is used and to improve your experience (legal basis:
            consent, LGPD art. 7, I). Contact data is used to handle your request (pre-contractual procedures, art. 7, V,
            and legitimate interest, art. 7, IX).
          </>
        ),
      },
      {
        title: "5. Sharing",
        body: (
          <>
            Analytics data is processed by Google (Google LLC), which may store it outside Brazil. We do not sell
            personal data. We may share information when required by law.
          </>
        ),
      },
      {
        title: "6. Your rights",
        body: (
          <>
            Under the LGPD you may request confirmation of processing, access, correction, anonymization or deletion of
            data, portability, and withdrawal of consent. Write to {mail()}.
          </>
        ),
      },
      {
        title: "7. Changes",
        body: <>This policy may be updated. The date of the latest revision is shown at the top of this page.</>,
      },
    ],
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = parseLocale((await cookies()).get("aragao-lang")?.value);
  return {
    title: content[locale].title,
    description: content[locale].description,
    alternates: { canonical: "/privacidade" },
    openGraph: {
      type: "website",
      locale: locale === "en" ? "en_US" : "pt_BR",
      url: `${SITE_URL}/privacidade`,
      siteName: SITE_NAME,
      title: `${content[locale].title} | ${SITE_NAME}`,
      description: content[locale].description,
      images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "AragãoDev — sites, sistemas e tecnologia" }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${content[locale].title} | ${SITE_NAME}`,
      description: content[locale].description,
      images: ["/opengraph-image.png"],
    },
  };
}

export default async function PrivacyPage() {
  const locale = parseLocale((await cookies()).get("aragao-lang")?.value);
  const c = content[locale];

  return (
    <main className="mx-auto max-w-3xl px-5 py-16 sm:py-24">
      <Link href="/" className="text-sm text-[#ff7a18] underline underline-offset-2">
        {c.back}
      </Link>
      <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">{c.title}</h1>
      <p className="mt-2 text-sm text-muted">
        {c.updatedLabel}: {c.updated}
      </p>

      <div className="mt-10 space-y-8 text-[15px] leading-relaxed text-foreground/85">
        {c.sections.map((s, i) => (
          <section key={s.title}>
            <h2 className="mb-2 text-xl font-semibold text-foreground">{s.title}</h2>
            {s.body && <p>{s.body}</p>}
            {s.list && (
              <ul className="list-disc space-y-1 pl-5">
                {s.list.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ul>
            )}
            {i === 2 && (
              <div className="mt-3">
                <PrivacyPreferencesButton locale={locale} />
              </div>
            )}
          </section>
        ))}
      </div>
    </main>
  );
}
