import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="id" className="scroll-pt-20">
      <Head>
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/svg+xml" href="/icon.svg" />
        <link rel="apple-touch-icon" href="/icon.png" />
        <meta
          name="theme-color"
          media="(prefers-color-scheme: light)"
          content="#FFFBF4"
        />
        <meta
          name="theme-color"
          media="(prefers-color-scheme: dark)"
          content="#13161E"
        />
      </Head>
      <body className="bg-[#FFFBF4] text-[#1A202C] dark:bg-[#13161E] dark:text-[#F1F5F9] antialiased">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
