'use client'
import { useState, useEffect } from 'react'

export default function Toast({ message, type = 'success', duration = 3000, onClose }) {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false)
      setTimeout(onClose, 300) // Esperar a que termine la animación
    }, duration)

    return () => clearTimeout(timer)
  }, [duration, onClose])

  const bgColor = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    warning: 'bg-yellow-500',
    info: 'bg-blue-500'
  }

  const icon = {
    success: '✅',
    error: '❌',
    warning: '⚠️',
    info: 'ℹ️'
}

return (
    <div
    className={`fixed top-4 right-4 ${bgColor[type]} text-white px-6 py-3 rounded-lg shadow-lg z-50 flex items-center gap-2 ${
        isVisible ? 'toast-enter' : 'toast-exit'
    }`}
    >
    <span className="text-lg">{icon[type]}</span>
    <span>{message}</span>
    <button
        onClick={() => {
        setIsVisible(false)
        setTimeout(onClose, 300)
        }}
    >
        ✕
    </button>
    </div>
)
}