import React from 'react'
import './styles.css'

export const metadata = {
  title: 'ClutchScale — Payload CMS + Next.js Starter',
  description: 'Engineered to lock in scale. Payload CMS 3 + Next.js + PostgreSQL starter by ClutchScale.',
  icons: { icon: '/favicon.svg' },
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="en">
      <body>
        <main>{children}</main>
      </body>
    </html>
  )
}
