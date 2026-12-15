import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ClientThemeWrapper } from '../components/ClientThemeWrapper'
import { I18nProvider } from '../components/I18nProvider'
import { HtmlLangSync } from '../components/HtmlLangSync'

const inter = Inter({ subsets: ['latin'] })

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

export const metadata: Metadata = {
  title: 'Jade-Diy Web Installer',
  description: 'Install your Jade-Diy directly from the web',
  // The site ships its own translations (language selector). Browser
  // auto-translation rewrites React-owned text nodes and crashes React
  // ("Failed to execute 'removeChild' on 'Node'").
  other: {
    google: 'notranslate',
  },
  icons: {
    icon: [
      {
        url: `${basePath}/pictures/logo.png`,
        sizes: 'any',
        type: 'image/png',
      }
    ]
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" translate="no" className="notranslate" suppressHydrationWarning>
      <body className={inter.className}>
        <ClientThemeWrapper>
          <I18nProvider>
              <HtmlLangSync />
              <div className="min-h-screen bg-background text-foreground">
                <main className="w-full p-4">
                  {children}
                </main>
              </div>
          </I18nProvider>
        </ClientThemeWrapper>
      </body>
    </html>
  )
}
