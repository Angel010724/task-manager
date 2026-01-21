'use client'
import { useState } from 'react'

export default function TaskCard({ task, onUpdate, onDelete, showToast }) {
    const [isUpdating, setIsUpdating] = useState(false)

    const statusConfig = {
        PENDING: {
            label: 'Pendiente',
            color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
            buttonColor: 'bg-blue-500 hover:bg-blue-600'
        },
        IN_PROGRESS: {
            label: 'En Progreso',
            color: 'bg-blue-100 text-blue-800 border-blue-200',
            buttonColor: 'bg-green-500 hover:bg-green-600'
        },
        COMPLETED: {
            label: 'Completada',
            color: 'bg-green-100 text-green-800 border-green-200',
            buttonColor: 'bg-gray-500 hover:bg-gray-600'
        }
    }

    const config = statusConfig[task.status]
    const isOverdue = new Date(task.dueDate) < new Date() && task.status !== 'COMPLETED'

    const handleStatusChange = async () => {
        setIsUpdating(true)
        const newStatus = {
            PENDING: 'IN_PROGRESS',
            IN_PROGRESS: 'COMPLETED',
            COMPLETED: 'PENDING'
        }[task.status]

        try {
            const response = await fetch('/api/tasks', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    id: task.id,
                    status: newStatus
                })
            })

            if (response.ok) {
                const updatedTask = await response.json()
                onUpdate(updatedTask)
                showToast(`Tarea marcada como ${statusConfig[newStatus].label.toLowerCase()}`, 'success')
            } else {
                showToast('Error actualizando la tarea', 'error')
            }
        } catch (error) {
            console.error('Error:', error)
            showToast('Error actualizando la tarea', 'error')
        } finally {
            setIsUpdating(false)
        }
    }

    const handleDelete = async () => {
        if (!confirm('¿Estás seguro de eliminar esta tarea?')) return

        try {
            const response = await fetch(`/api/tasks?id=${task.id}`, {
                method: 'DELETE'
            })

            if (response.ok) {
                onDelete(task.id)
                showToast('Tarea eliminada exitosamente', 'success')
            } else {
                showToast('Error eliminando la tarea', 'error')
            }
        } catch (error) {
            console.error('Error:', error)
            showToast('Error eliminando la tarea', 'error')
        }
    }

    return (
        <div className={`card border-l-4 ${isOverdue ? 'border-l-red-500 bg-red-50' : 'border-l-blue-500'}`}>
            <div className="flex justify-between items-start mb-3">
                <h3 className={`font-semibold text-lg ${isOverdue ? 'text-red-700' : 'text-gray-800'}`}>
                    {task.title}
                </h3>
                <span className={`px-3 py-1 rounded-full text-sm font-medium border ${config.color}`}>
                    {config.label}
                </span>
            </div>

            {task.description && (
                <p className="text-gray-600 mb-3 text-sm">{task.description}</p>
            )}

            <div className="flex justify-between items-center text-sm text-gray-500 mb-4">
                <span>
                    📅 {new Date(task.dueDate).toLocaleDateString('es-ES', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                    })}
                </span>
                {isOverdue && (
                    <span className="text-red-600 font-medium">¡Vencida!</span>
                )}
            </div>

            <div className="flex gap-2">
                <button
                    onClick={handleStatusChange}
                    disabled={isUpdating}
                    className={`flex-1 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200 ${config.buttonColor} ${isUpdating ? 'opacity-50 cursor-not-allowed' : ''
                        }`}
                >
                    {isUpdating ? '⏳' : '🔄'} {
                        task.status === 'PENDING' ? 'Iniciar' :
                            task.status === 'IN_PROGRESS' ? 'Completar' : 'Reiniciar'
                    }
                </button>

                <button
                    onClick={handleDelete}
                    className="btn-danger"
                >
                    🗑️ Eliminar
                </button>
            </div>
        </div>
    )
}