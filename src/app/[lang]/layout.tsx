import type { Metadata } from 'next';
import Script from 'next/script';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import SetHtmlLang from '@/components/layout/SetHtmlLang';
import { DictionaryProvider } from '@/components/providers/DictionaryProvider';
import QueryProvider from '@/components/providers/QueryProvider';
import { TOTAL_POKEMON } from '@/constants/pokemon';
import { getDictionary } from '@/lib/i18n/dictionaries';

export const metadata: Metadata = {
  title: '나만의 포켓몬 도감',
  description: `${TOTAL_POKEMON}종 포켓몬의 정보, 타입, 진화, 스프라이트를 확인하세요.`,
  other: {
    'google-adsense-account': 'ca-pub-3873060133678296',
  },
};

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang: language } = await params;
  const dictionary = await getDictionary(language);

  return (
    <>
      <Script id="gtm" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-KSP7LZS9');`}
      </Script>
      <noscript>
        <iframe
          title="Google Tag Manager"
          src="https://www.googletagmanager.com/ns.html?id=GTM-KSP7LZS9"
          height="0"
          width="0"
          style={{ display: 'none', visibility: 'hidden' }}
        />
      </noscript>
      <SetHtmlLang language={language} />
      <QueryProvider>
        <DictionaryProvider dictionary={dictionary}>
          <div className="flex min-h-dvh flex-col overflow-x-clip">
            <Header />
            <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 md:px-6 lg:px-8">
              {children}
            </main>
            <Footer language={language} />
          </div>
        </DictionaryProvider>
      </QueryProvider>
    </>
  );
}
