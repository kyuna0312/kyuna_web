import { appWithTranslation } from 'next-i18next'
import nextI18NextConfig from '../next-i18next.config'
import { ChakraProvider } from '@chakra-ui/react'
import theme from '../lib/theme'
import ErrorBoundary from '../components/error-boundary'
import { AnimatePresence } from 'framer-motion'
import Layout from '../components/layouts/main'
import { Analytics } from '@vercel/analytics/react'
import { RouteLoadingBar } from '../components/route-loading-bar'
import { useEffect } from 'react'
import { Fraunces, IBM_Plex_Sans, IBM_Plex_Mono } from 'next/font/google'

// Self-hosted by next/font: no render-blocking request to Google Fonts.
// Plex carries Cyrillic for the Mongolian locale; Fraunces has none.
const fraunces = Fraunces({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz']
})
const plexSans = IBM_Plex_Sans({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600']
})
const plexMono = IBM_Plex_Mono({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500']
})

if (typeof window !== 'undefined') {
  window.history.scrollRestoration = 'manual'
}

function Website({ Component, pageProps, router }) {
  useEffect(() => {
    // Unregister the old service worker so returning visitors don't get the
    // pre-redesign site from its cache.
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker
        .getRegistrations()
        .then(registrations => registrations.forEach(r => r.unregister()))
        .catch(() => {})
    }
  }, [])

  return (
    <ErrorBoundary>
      <ChakraProvider theme={theme}>
        <style jsx global>{`
          :root {
            --font-fraunces: ${fraunces.style.fontFamily};
            --font-plex-sans: ${plexSans.style.fontFamily};
            --font-plex-mono: ${plexMono.style.fontFamily};
          }
        `}</style>
        <RouteLoadingBar />
        <Layout router={router}>
          <AnimatePresence
            mode="wait"
            // The first page paints as served; only route changes animate in.
            // Starting it at opacity 0 held LCP until hydration (~5 s on mobile).
            initial={false}
            onExitComplete={() => {
              if (typeof window !== 'undefined') {
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }
            }}
          >
            <Component {...pageProps} key={router.route} />
          </AnimatePresence>
          <Analytics />
        </Layout>
      </ChakraProvider>
    </ErrorBoundary>
  )
}

export default appWithTranslation(Website, nextI18NextConfig)
