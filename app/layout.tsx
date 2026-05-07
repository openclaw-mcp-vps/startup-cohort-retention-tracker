import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Cohort Retention Tracker — Visual cohort analysis for startup metrics',
  description: 'Connect your analytics APIs and generate beautiful cohort retention charts with automated insights. Built for SaaS founders, growth teams, and product managers.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="b4cba753-35ac-4962-bfdf-b49d40ff9b95"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
