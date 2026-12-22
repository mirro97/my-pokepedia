interface FooterProps {
  language: string;
}

export default function Footer({ language }: FooterProps) {
  return (
    <footer className="bg-accent text-[13px] leading-relaxed text-muted-foreground">
      <div className="mx-auto max-w-[1200px] px-4 py-12 md:px-6 md:py-14 lg:px-8">
        {language === 'en'
          ? 'This page was created for personal portfolio purposes only, not for commercial use.'
          : '본 페이지는 상업적 목적이 아닌 개인 포트폴리오용으로 제작되었습니다.'}
        <br />© 2023 Kang, Su-Jeong. All Rights Reserved.
      </div>
    </footer>
  );
}
