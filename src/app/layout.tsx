import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'JUSTICE | Адвокатское бюро',
  description: 'Адвокатское бюро JUSTICE - защита прав, судебные споры, корпоративное право. Москва.',
  keywords: 'юрист, адвокат, юридические услуги, защита прав, Москва',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
