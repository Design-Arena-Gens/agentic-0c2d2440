import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'متجر الكتروني',
  description: 'متجر إلكتروني متكامل للتسوق عبر الإنترنت',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  )
}
