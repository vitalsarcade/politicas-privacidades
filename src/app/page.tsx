"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";

const sections = [
  {
    title: "Coleta e uso de informações",
    content: [
      "O aplicativo coleta informações quando você o baixa e usa. Essas informações podem incluir dados como:",
      "• O endereço de protocolo de internet (por exemplo, endereço IP) do seu dispositivo.",
      "• As páginas do aplicativo que você visita, a data e hora da sua visita e o tempo gasto nessas páginas.",
      "• O tempo gasto no aplicativo.",
      "• O sistema operacional que você usa em seu dispositivo móvel.",
      "O aplicativo não coleta informações precisas sobre a localização do seu dispositivo móvel.",
      "O aplicativo não utiliza tecnologias de Inteligência Artificial (IA) para processar seus dados ou fornecer funcionalidades.",
      "O prestador de serviços poderá usar as informações que você forneceu para entrar em contato com você ocasionalmente e fornecer informações importantes, avisos necessários e promoções de marketing.",
      "Para uma melhor experiência ao usar o Aplicativo, o Provedor de Serviços poderá solicitar que você nos forneça certas informações de identificação pessoal. As informações solicitadas pelo Provedor de Serviços serão retidas por ele e usadas conforme descrito nesta política de privacidade.",
    ],
  },
  {
    title: "Acesso de terceiros",
    content: [
      "Apenas dados agregados e anonimizados são transmitidos periodicamente a serviços externos para auxiliar o Provedor de Serviços a aprimorar o Aplicativo e seus serviços. O Provedor de Serviços poderá compartilhar suas informações com terceiros conforme descrito nesta declaração de privacidade.",
      "Observe que o Aplicativo utiliza serviços de terceiros que possuem suas próprias Políticas de Privacidade sobre o tratamento de dados. Abaixo estão os links para as Políticas de Privacidade dos provedores de serviços terceirizados utilizados pelo Aplicativo:",
      "• AdMob",
      "O provedor de serviços poderá divulgar informações fornecidas pelo usuário e informações coletadas automaticamente:",
      "• conforme exigido por lei, como por exemplo, para cumprir uma intimação ou processo legal semelhante;",
      "• quando acreditam de boa-fé que a divulgação é necessária para proteger seus direitos, proteger sua segurança ou a segurança de terceiros, investigar fraudes ou responder a uma solicitação governamental;",
      "• com seus prestadores de serviços de confiança, que trabalham em seu nome, não têm uso independente das informações que divulgamos a eles e concordaram em cumprir as regras estabelecidas nesta declaração de privacidade.",
    ],
  },
  {
    title: "Direito de optar por não participar",
    content: [
      "Você pode interromper facilmente toda a coleta de informações pelo aplicativo desinstalando-o. Você pode usar os processos de desinstalação padrão disponíveis no seu dispositivo móvel, na loja de aplicativos ou na sua rede.",
    ],
  },
  {
    title: "Política de Retenção de Dados",
    content: [
      "O provedor de serviços reterá os dados fornecidos pelo usuário enquanto você usar o aplicativo e por um período razoável após o término do uso. Se desejar que os dados fornecidos por você por meio do aplicativo sejam excluídos, entre em contato com o provedor pelo endereço vitalsarcade@gmail.com e ele responderá em um prazo razoável.",
    ],
  },
  {
    title: "Crianças",
    content: [
      "O provedor de serviços não utiliza o aplicativo para solicitar dados ou realizar marketing direcionado a crianças menores de 13 anos.",
      "O Aplicativo não se destina a menores de 13 anos. O Provedor de Serviços não coleta intencionalmente informações de identificação pessoal de crianças menores de 13 anos. Caso o Provedor de Serviços descubra que uma criança menor de 13 anos forneceu informações pessoais, excluirá imediatamente essas informações de seus servidores. Se você for pai/mãe ou responsável legal e souber que seu filho(a) nos forneceu informações pessoais, entre em contato com o Provedor de Serviços (vitalsarcade@gmail.com) para que possamos tomar as medidas necessárias.",
    ],
  },
  {
    title: "Segurança",
    content: [
      "O provedor de serviços se preocupa em proteger a confidencialidade de suas informações. O provedor de serviços implementa medidas de segurança físicas, eletrônicas e processuais para proteger as informações que processa e mantém.",
    ],
  },
  {
    title: "Mudanças",
    content: [
      "Esta política pode ser atualizada periodicamente. Sempre que houver alterações relevantes, as mudanças serão comunicadas por meio do próprio Aplicativo ou por outros meios razoáveis.",
    ],
  },
  {
    title: "Seu consentimento",
    content: [
      "Ao usar o Aplicativo, o usuário concorda com esta Política de Privacidade e com a coleta e uso de informações descritos aqui.",
    ],
  },
  {
    title: "Contate-nos",
    content: [
      "Se tiver dúvidas sobre esta política ou sobre o uso de seus dados, entre em contato pelo e-mail vitalsarcade@exemplo.com.",
    ],
  },
];

function PrivacyPageContent() {
  const searchParams = useSearchParams();
  const [openSections, setOpenSections] = useState(() =>
    sections.map(() => false),
  );
  const [fontScale, setFontScale] = useState(1);

  const appName = searchParams.get("app") ?? "Meu App de Carne";
  const title = searchParams.get("titulo") ?? "Pastel";
  const authorName = searchParams.get("autor") ?? "Vitals Arcade";
  const email = searchParams.get("email") ?? "vitalsarcade@exemplo.com";

  const sectionsWithValues = useMemo(() => {
    return sections.map((section) => ({
      ...section,
      content: section.content.map((line) =>
        line
          .replace(/contato@exemplo\.com/g, email)
          .replace(/Vitals Arcade/g, authorName),
      ),
    }));
  }, [authorName, email]);

  const toggleSection = (index: number) => {
    setOpenSections((current) =>
      current.map((open, idx) => (idx === index ? !open : open)),
    );
  };

  const increaseFont = () =>
    setFontScale((current) => Math.min(current + 0.1, 1.6));
  const decreaseFont = () =>
    setFontScale((current) => Math.max(current - 0.1, 0.9));
  const resetFont = () => setFontScale(1);

  useEffect(() => {
    document.documentElement.style.fontSize = `${fontScale * 100}%`;
  }, [fontScale]);

  return (
    <main className="min-h-screen bg-[#f5f9ff] text-[#142f4b]">
      <div className="mx-auto flex max-w-4xl flex-col gap-8 px-6 py-12 md:px-8 lg:px-10">
        <header className="text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.35em] text-[#4b82c4]">
            Sistema de dados
          </p>
          <h1 className="text-5xl font-semibold tracking-tight text-[#0f2a47]">
            Política de Privacidade
          </h1>
          <p className="mt-3 text-xl font-medium text-[#3f6c96]">{title}</p>
        </header>

        <div className="flex flex-wrap items-center justify-center gap-3 rounded-full border border-[#1565d8]/20 bg-white/90 px-4 py-3 shadow-[0_12px_30px_-20px_rgba(21,101,216,0.35)] backdrop-blur-sm">
          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-[#1565d8]">
            Tamanho da fonte
          </span>
          <button
            type="button"
            onClick={decreaseFont}
            className="rounded-full border border-[#1565d8]/20 bg-[#eff6ff] px-4 py-2 text-sm font-semibold text-[#1565d8] transition hover:bg-[#dde9ff]"
          >
            A-
          </button>
          <button
            type="button"
            onClick={resetFont}
            className="rounded-full border border-[#1565d8]/20 bg-[#eff6ff] px-4 py-2 text-sm font-semibold text-[#1565d8] transition hover:bg-[#dde9ff]"
          >
            100%
          </button>
          <button
            type="button"
            onClick={increaseFont}
            className="rounded-full border border-[#1565d8]/20 bg-[#eff6ff] px-4 py-2 text-sm font-semibold text-[#1565d8] transition hover:bg-[#dde9ff]"
          >
            A+
          </button>
        </div>

        <section className="rounded-[32px] border border-[#1565d8]/12 bg-[#f9fbff] p-8 shadow-[0_30px_80px_-40px_rgba(20,47,75,0.08)]">
          <p className="text-lg leading-8 text-[#23395b]">
            Esta política de privacidade aplica-se ao aplicativo{" "}
            <strong className="text-[#0f2a47]">{appName}</strong> (doravante
            denominado “Aplicativo”) para dispositivos móveis, criado por{" "}
            <strong className="text-[#0f2a47]">{authorName}</strong> (doravante
            denominado “Prestador de Serviços”) como um serviço gratuito. Este
            serviço destina-se ao uso “TAL COMO ESTÁ”.
          </p>
        </section>

        <section className="flex flex-col gap-4">
          {sectionsWithValues.map((section, index) => (
            <details
              key={section.title}
              open={openSections[index]}
              className="relative overflow-hidden rounded-[28px] border border-[#1565d8]/12 bg-[#f8fbff] shadow-[0_20px_40px_-24px_rgba(20,47,75,0.08)] transition duration-300"
            >
              <summary
                className="flex cursor-pointer list-none items-center justify-between rounded-[28px] px-6 py-5 text-left text-lg font-semibold text-[#0f2a47] transition hover:bg-[#eef4ff]"
                onClick={(event) => {
                  event.preventDefault();
                  toggleSection(index);
                }}
              >
                <span>{section.title}</span>
                <button
                  type="button"
                  onClick={(event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    toggleSection(index);
                  }}
                  className="ml-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#1565d8]/20 bg-[#eff6ff] text-[#0f2a47] transition hover:bg-[#d9e9ff] hover:text-[#0b2a4f]"
                  aria-label={`${openSections[index] ? "Fechar" : "Abrir"} seção ${section.title}`}
                >
                  {openSections[index] ? "×" : "+"}
                </button>
              </summary>
              <div className="border-t border-[#1565d8]/15 bg-[#ffffff] px-6 py-6 text-[#23395b]">
                {section.content.map((line, lineIndex) => {
                  if (line.startsWith("•")) {
                    return (
                      <li
                        key={`${section.title}-${lineIndex}`}
                        className="ml-6 mt-3 list-disc leading-8 text-[#23395b]"
                      >
                        {line.replace("• ", "")}
                      </li>
                    );
                  }

                  return (
                    <p
                      key={`${section.title}-${lineIndex}`}
                      className="mb-3 leading-8 last:mb-0 text-[#23395b]"
                    >
                      {line}
                    </p>
                  );
                })}
              </div>
            </details>
          ))}
        </section>

        <footer className="border-t border-[#1565d8]/15 pt-6 text-center text-sm text-[#3f6c96]">
          <p>Última atualização: 30/07/2026</p>
        </footer>
      </div>
    </main>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50" />}>
      <PrivacyPageContent />
    </Suspense>
  );
}
