import type { AppProps } from 'next/app';
import Head from 'next/head';
import Script from 'next/script';
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import localFont from 'next/font/local';
import { GA_ID, handleCalendlyMessage, handleDocumentClick, trackPageView } from '../lib/analytics';
import '../styles/globals.css';

const geistSans = localFont({
  src: '../public/fonts/Geist-Variable.woff2',
  variable: '--font-geist-sans',
  weight: '100 900',
  display: 'swap'
});

const geistMono = localFont({
  src: '../public/fonts/GeistMono-Variable.woff2',
  variable: '--font-geist-mono',
  weight: '100 900',
  display: 'swap'
});

const GTM_CONTAINER_ID = 'GTM-KNSKW8S';

function MyApp({ Component, pageProps }: AppProps) {
  const router = useRouter();

  useEffect(() => {
    // The first page_view is sent by the gtag init script below; this covers
    // every client-side navigation after it.
    router.events.on('routeChangeComplete', trackPageView);
    document.addEventListener('click', handleDocumentClick);
    window.addEventListener('message', handleCalendlyMessage);

    return () => {
      router.events.off('routeChangeComplete', trackPageView);
      document.removeEventListener('click', handleDocumentClick);
      window.removeEventListener('message', handleCalendlyMessage);
    };
  }, [router.events]);

  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#0b1220" />
      </Head>
      <Script strategy="afterInteractive" src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
      <Script id="gtag-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          var gaLocal = /^(localhost|127\\.0\\.0\\.1|\\[::1\\])$/.test(window.location.hostname);
          // ?internal=1 / ?internal=0 marks this browser as Luigi's (see lib/analytics.ts)
          var gaInternal = false;
          try {
            var internalParam = new URLSearchParams(window.location.search).get('internal');
            if (internalParam === '1') localStorage.setItem('askvio_internal', '1');
            if (internalParam === '0') localStorage.removeItem('askvio_internal');
            gaInternal = localStorage.getItem('askvio_internal') === '1';
          } catch (e) {}
          var gaConfig = { send_page_view: false };
          if (gaLocal) gaConfig.debug_mode = true;
          if (gaInternal) gaConfig.traffic_type = 'internal';
          gtag('config', '${GA_ID}', gaConfig);
          gtag('event', 'page_view', {
            page_location: window.location.href,
            page_path: window.location.pathname,
            page_title: document.title,
            traffic_type: gaInternal ? 'internal' : undefined,
            send_to: '${GA_ID}'
          });
        `}
      </Script>
      <Script id="gtm-init" strategy="afterInteractive">
        {`
          (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','${GTM_CONTAINER_ID}');
        `}
      </Script>
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${GTM_CONTAINER_ID}`}
          height="0"
          width="0"
          style={{ display: 'none', visibility: 'hidden' }}
        />
      </noscript>
      <div className={`${geistSans.variable} ${geistMono.variable} font-sans`}>
        <Component {...pageProps} />
      </div>
    </>
  );
}

export default MyApp;
