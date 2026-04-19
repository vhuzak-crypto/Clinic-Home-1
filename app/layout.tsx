import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MedClinic — Expert Care You Can Trust',
  description: 'Professional medical services with experienced doctors and compassionate care.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
