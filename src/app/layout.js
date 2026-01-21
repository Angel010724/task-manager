'use client'
import { Inter } from 'next/font/google'
import './globals.css'
import { useEffect } from 'react'

const inter = Inter({ subsets: ['latin'] })

// Configurar cron job para notificaciones (solo en producción)
if (typeof window === 'undefined' && process.env.NODE_ENV === 'production') {
const cron = require('node-cron')

  // Ejecutar cada hora
  cron.schedule('0 * * * *', async () => {
    try {
    await fetch(`${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/api/notifications`, {
        method: 'POST'
    })
    } catch (error) {
    console.error('Error en cron job:', error)
    }
})
}

export default function RootLayout({ children }) {
return (
    <html lang="es">
    <body className={inter.className}>
        {children}
    </body>
    </html>
)
}