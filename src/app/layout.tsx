import type { Metadata } from 'next'
import './globals.scss'
import { Providers } from './providers'

export const metadata: Metadata = {
  title: 'Yokai Monitoring Dashboard',
  description: 'Real-time monitoring system for spiritual anomalies',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}

