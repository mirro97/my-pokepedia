import type { Metadata } from 'next';
import '@/styles/global.css';

export const metadata: Metadata = {
  icons: {
    icon: '/images/rare-candy.ico',
  },
};

// 화면이 그려지기 전에 테마를 정해 깜빡임을 막는다. 고른 적이 없으면 기기 설정을 따른다
const THEME_SCRIPT = `try{var t=localStorage.getItem('theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
