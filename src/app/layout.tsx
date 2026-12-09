import type { Metadata } from 'next'
import './globals.css'
import Script from 'next/script'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ScrollProgress from '@/components/ScrollProgress'
import CalendlyButton from '@/components/CalendlyButton'

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || 'GTM-TCNXKNRH'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.flaretechnologies.in'),
  title: 'Flare Technologies | B2B Lead Generation & Growth Team',
  description: 'We run your sales and marketing as one system: ICP research, LinkedIn, SEO, ads and a sales team that books qualified meetings in your calendar.',
  openGraph: {
    images: ['/assets/og-image.png'],
  },
}
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="google-site-verification" content="QOpyeAYh01vxPWl1W0MmVlaongmHrn_Ejlfv9iYKiAA" />
        <link rel="icon" href="/assets/favicon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600;700&family=Manrope:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        {/* Microsoft Clarity */}
        <script dangerouslySetInnerHTML={{ __html: `
          (function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "zptbu0zt5k");
        `}} />
      </head>
      <body>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
            title="Google Tag Manager"
          />
        </noscript>
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-91M2M9XNL2" strategy="afterInteractive" />
        <Script id="ga4-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-91M2M9XNL2', { send_page_view: true });`}
        </Script>
        <a className="skip" href="#main">Skip to content</a>
        <ScrollProgress />
        <Header />
        <main id="main" style={{ display: 'contents' }}>
          {children}
        </main>
        <Footer />
        <CalendlyButton />
      </body>
    </html>
  )
}
