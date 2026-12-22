import type { Metadata } from 'next';
import Script from 'next/script';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import SetHtmlLang from '@/components/layout/SetHtmlLang';
import { DictionaryProvider } from '@/components/providers/DictionaryProvider';
import QueryProvider from '@/components/providers/QueryProvider';
import { getDictionary } from '@/lib/i18n/dictionaries';

interface LangLayoutProps {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: LangLayoutProps): Promise<Metadata> {
  const { lang: language } = await params;
  const dictionary = await getDictionary(language);

  return {
    title: dictionary.myPokemonEncyclopedia,
    other: {
      'google-adsense-account': 'ca-pub-3873060133678296',
    },
  };
}

export default async function LangLayout({ children, params }: LangLayoutProps) {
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
            <main className="page-container flex-1">{children}</main>
            <Footer />
          </div>
        </DictionaryProvider>
      </QueryProvider>
    </>
  );
}
