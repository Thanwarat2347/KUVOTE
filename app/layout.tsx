import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono, Noto_Sans_Thai } from 'next/font/google'
import { NavHeader } from '@/components/nav-header'
import { Footer } from '@/components/footer'
import { I18nProvider } from '@/lib/i18n'
import { Toaster } from 'sonner'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });
const _notoSansThai = Noto_Sans_Thai({ subsets: ["thai"], weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  title: {
    default: 'KU Vote - Student Council Election Platform',
    template: '%s | KU Vote',
  },
  description: 'Kasetsart University Student Council Election Platform. Discuss policies, match with candidates, and make informed decisions.',
}

export const viewport: Viewport = {
  themeColor: '#006A4E',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <I18nProvider>
          <div className="flex min-h-screen flex-col">
            <NavHeader />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <Toaster richColors position="bottom-right" />
        </I18nProvider>
      </body>
    </html>
  )
}
