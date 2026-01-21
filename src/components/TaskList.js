'use client'
import { useState, useEffect } from 'react'
import TaskCard from './TaskCard'
import Toast from './Toast'

export default function TaskList() {
    const [tasks, setTasks] = useState([])
    const [filteredTasks, setFilteredTasks] = useState([])
    const [filter, setFilter] = useState('all')
    const [loading, setLoading] = useState(true)
    const [toast, setToast] = useState(null)

    useEffect(() => {
        fetchTasks()
    }, [])

    useEffect(() => {
        filterTasks()
    }, [tasks, filter])

    const fetchTasks = async () => {
        try {
            console.log('🚀 Fetching tasks...')
            const response = await fetch('/api/tasks')
            
            console.log('📊 Response status:', response.status)
            console.log('📝 Content-Type:', response.headers.get('content-type'))
            
            if (!response.ok) {
                console.log('❌ Response not OK:', response.status)
                showToast('Error cargando las tareas', 'error')
                return
            }

            // Verificar que la respuesta sea JSON
            const contentType = response.headers.get('content-type')
            if (!contentType || !contentType.includes('application/json')) {
                console.error('❌ Response is not JSON:', contentType)
                const text = await response.text()
                console.log('Response body:', text.substring(0, 200) + '...')
                showToast('Error: Respuesta inválida del servidor', 'error')
                return
            }

            // Ahora sí parseamos el JSON de forma segura
            const data = await response.json()
            console.log('✅ Tasks loaded:', data.length)
            setTasks(data)
            
        } catch (error) {
            console.error('💥 Error in fetchTasks:', error)
            if (error.message.includes('Unexpected token')) {
                showToast('Error: El servidor devolvió una respuesta inválida', 'error')
            } else {
                showToast('Error cargando las tareas', 'error')
            }
        } finally {
            setLoading(false)
        }
    }

    const filterTasks = () => {
        let filtered = [...tasks]

        switch (filter) {
            case 'pending':
                filtered = tasks.filter(task => task.status === 'PENDING')
                break
            case 'in_progress':
                filtered = tasks.filter(task => task.status === 'IN_PROGRESS')
                break
            case 'completed':
                filtered = tasks.filter(task => task.status === 'COMPLETED')
                break
            case 'overdue':
                filtered = tasks.filter(task =>
                    new Date(task.dueDate) < new Date() && task.status !== 'COMPLETED'
                )
                break
            default:
                filtered = tasks
        }

        // Ordenar por fecha de vencimiento
        filtered.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
        setFilteredTasks(filtered)
    }

    const showToast = (message, type = 'success') => {
        setToast({ message, type })
    }

    const handleTaskUpdate = (updatedTask) => {
        setTasks(tasks.map(task =>
            task.id === updatedTask.id ? updatedTask : task
        ))
    }

    const handleTaskDelete = (taskId) => {
        setTasks(tasks.filter(task => task.id !== taskId))
    }

    const handleDeleteCompleted = async () => {
        const completedCount = tasks.filter(task => task.status === 'COMPLETED').length

        if (completedCount === 0) {
            showToast('No hay tareas completadas para eliminar', 'info')
            return
        }

        if (!confirm(`¿Eliminar ${completedCount} tarea(s) completada(s)?`)) return

        try {
            const response = await fetch('/api/tasks?deleteCompleted=true', {
                method: 'DELETE'
            })

            if (!response.ok) {
                showToast('Error eliminando las tareas', 'error')
                return
            }

            // Verificar que la respuesta sea JSON
            const contentType = response.headers.get('content-type')
            if (contentType && contentType.includes('application/json')) {
                await response.json() // Parsear la respuesta si es JSON
            }

            setTasks(tasks.filter(task => task.status !== 'COMPLETED'))
            showToast(`${completedCount} tarea(s) eliminada(s)`, 'success')
            
        } catch (error) {
            console.error('Error:', error)
            showToast('Error eliminando las tareas', 'error')
        }
    }

    const getFilterStats = () => {
        const pending = tasks.filter(task => task.status === 'PENDING').length
        const inProgress = tasks.filter(task => task.status === 'IN_PROGRESS').length
        const completed = tasks.filter(task => task.status === 'COMPLETED').length
        const overdue = tasks.filter(task =>
            new Date(task.dueDate) < new Date() && task.status !== 'COMPLETED'
        ).length

        return { pending, inProgress, completed, overdue, total: tasks.length }
    }

    if (loading) {
        return (
            <div className="text-center py-8">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                <p className="mt-4 text-gray-600">Cargando tareas...</p>
            </div>
        )
    }

    const stats = getFilterStats()

    return (
        <div>
            {/* Filtros */}
            <div className="card mb-6">
                <div className="flex flex-wrap gap-3 items-center justify-between">
                    <div className="flex flex-wrap gap-2">
                        <button
                            onClick={() => setFilter('all')}
                            className={`px-4 py-2 rounded-lg font-medium transition-colors ${filter === 'all'
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                }`}
                        >
                            📋 Todas ({stats.total})
                        </button>

                        <button
                            onClick={() => setFilter('pending')}
                            className={`px-4 py-2 rounded-lg font-medium transition-colors ${filter === 'pending'
                                    ? 'bg-yellow-500 text-white'
                                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                }`}
                        >
                            ⏳ Pendientes ({stats.pending})
                        </button>

                        <button
                            onClick={() => setFilter('in_progress')}
                            className={`px-4 py-2 rounded-lg font-medium transition-colors ${filter === 'in_progress'
                                    ? 'bg-blue-500 text-white'
                                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                }`}
                        >
                            🔄 En Progreso ({stats.inProgress})
                        </button>

                        <button
                            onClick={() => setFilter('completed')}
                            className={`px-4 py-2 rounded-lg font-medium transition-colors ${filter === 'completed'
                                    ? 'bg-green-500 text-white'
                                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                }`}
                        >
                            ✅ Completadas ({stats.completed})
                        </button>

                        {stats.overdue > 0 && (
                            <button
                                onClick={() => setFilter('overdue')}
                                className={`px-4 py-2 rounded-lg font-medium transition-colors ${filter === 'overdue'
                                        ? 'bg-red-500 text-white'
                                        : 'bg-red-100 text-red-700 hover:bg-red-200'
                                    }`}
                            >
                                🚨 Vencidas ({stats.overdue})
                            </button>
                        )}
                    </div>

                    {stats.completed > 0 && (
                        <button
                            onClick={handleDeleteCompleted}
                            className="btn-danger"
                        >
                            🗑️ Eliminar Completadas
                        </button>
                    )}
                </div>
            </div>

            {/* Lista de Tareas */}
            <div className="space-y-4">
                {filteredTasks.length === 0 ? (
                    <div className="text-center py-12 text-gray-500">
                        <div className="text-6xl mb-4">📝</div>
                        <h3 className="text-lg font-medium mb-2">
                            {filter === 'all'
                                ? 'No tienes tareas aún'
                                : `No hay tareas ${filter === 'pending' ? 'pendientes' :
                                    filter === 'in_progress' ? 'en progreso' :
                                        filter === 'completed' ? 'completadas' :
                                            filter === 'overdue' ? 'vencidas' : ''
                                }`
                            }
                        </h3>
                        <p>
                            {filter === 'all'
                                ? '¡Crea tu primera tarea para empezar!'
                                : 'Cambia el filtro para ver otras tareas'
                            }
                        </p>
                    </div>
                ) : (
                    filteredTasks.map(task => (
                        <TaskCard
                            key={task.id}
                            task={task}
                            onUpdate={handleTaskUpdate}
                            onDelete={handleTaskDelete}
                            showToast={showToast}
                        />
                    ))
                )}
            </div>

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