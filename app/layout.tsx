import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MDA — Marketing Decision Agent',
  description: 'Your SEO team, automated.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#0a0a0f] text-[#f1f5f9]">{children}</body>
    </html>
  )
}
