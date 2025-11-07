import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Java Stream API - Interactive Guide',
  description: 'Learn Java Stream API with interactive examples',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
