'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import TaskForm from '@/components/TaskForm'
import TaskList from '@/components/TaskList'
import Toast from '@/components/Toast'

export default function DashboardPage() {
    const [user, setUser] = useState(null)
    const [tasks, setTasks] = useState([])
    const [toast, setToast] = useState(null)
    const [refreshTasks, setRefreshTasks] = useState(0)
    const router = useRouter()

    useEffect(() => {
        // Verificar autenticación y obtener usuario
        fetchUserData()
    }, [])

    const fetchUserData = async () => {
        try {
            // Obtener datos del usuario desde las tareas (incluye user info)
            const response = await fetch('/api/tasks')
            if (!response.ok) {
                router.push('/login')
                return
            }

            // Simular datos de usuario (en una app real, tendrías un endpoint para esto)
            setUser({ name: 'Usuario', email: 'user@example.com' })
        } catch (error) {
            console.error('Error:', error)
            router.push('/login')
        }
    }

    const handleLogout = async () => {
        try {
            // Limpiar la cookie del token
            document.cookie = 'token=; Max-Age=0; path=/'
            router.push('/login')
        } catch (error) {
            console.error('Error en logout:', error)
        }
    }

    const handleTaskCreated = (newTask) => {
        setTasks(prev => [...prev, newTask])
        // Forzar actualización de la lista de tareas
        setRefreshTasks(prev => prev + 1)
    }

    const showToast = (message, type = 'success') => {
        setToast({ message, type })
    }

    const sendTestNotification = async () => {
        try {
            const response = await fetch('/api/notifications', {
                method: 'POST'
            })

            const data = await response.json()

            if (response.ok) {
                showToast(`Notificaciones enviadas: ${data.count}`, 'success')
            } else {
                showToast('Error enviando notificaciones', 'error')
            }
        } catch (error) {
            console.error('Error:', error)
            showToast('Error enviando notificaciones', 'error')
        }
    }

    if (!user) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white shadow-sm border-b">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex justify-between items-center">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">
                                📝 TaskManager
                            </h1>
                            <p className="text-gray-600">¡Hola, {user.name}! 👋</p>
                        </div>

                        <div className="flex items-center gap-4">
                            <button
                                onClick={sendTestNotification}
                                className="btn-secondary"
                                title="Enviar notificaciones de prueba"
                            >
                                📧 Test Email
                            </button>

                            <button
                                onClick={handleLogout}
                                className="btn-danger"
                            >
                                🚪 Cerrar Sesión
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="container mx-auto px-4 py-8">
                <div className="max-w-4xl mx-auto">
                    {/* Formulario de nueva tarea */}
                    <TaskForm onTaskCreated={handleTaskCreated} showToast={showToast} />

                    {/* Lista de tareas */}
                    <TaskList key={refreshTasks} />
                </div>
            </main>

            {/* Toast */}
            {toast && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onClose={() => setToast(null)}
                />
            )}
        </div>
    )
}