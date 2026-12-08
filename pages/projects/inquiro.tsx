import Head from 'next/head';
import { useEffect } from 'react';

// AskVio's page used to live at /projects/inquiro (the product's working name). Keep old links working.
const TARGET = '/projects/askvio/';

export default function InquiroRedirect() {
  useEffect(() => {
    window.location.replace(TARGET);
  }, []);
  return (
    <Head>
      <title>AskVio</title>
      <meta httpEquiv="refresh" content={`0; url=${TARGET}`} />
      <link rel="canonical" href={`https://lrusso.it${TARGET}`} />
      <meta name="robots" content="noindex" />
    </Head>
  );
}
