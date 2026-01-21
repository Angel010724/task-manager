'use client'
import { useState } from 'react'

export default function TaskForm({ onTaskCreated, showToast }) {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        dueDate: ''
    })
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!formData.title || !formData.dueDate) {
            showToast('Título y fecha límite son requeridos', 'error')
            return
        }

        setIsSubmitting(true)

        try {
            const response = await fetch('/api/tasks', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            })

            if (response.ok) {
                const newTask = await response.json()
                onTaskCreated(newTask)
                setFormData({ title: '', description: '', dueDate: '' })
                showToast('Tarea creada exitosamente', 'success')
            } else {
                const error = await response.json()
                showToast(error.error || 'Error creando la tarea', 'error')
            }
        } catch (error) {
            console.error('Error:', error)
            showToast('Error creando la tarea', 'error')
        } finally {
            setIsSubmitting(false)
        }
    }

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    return (
        <div className="card mb-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">📝 Nueva Tarea</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
                        Título *
                    </label>
                    <input
                        type="text"
                        id="title"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="Ej: Completar informe mensual"
                        required
                    />
                </div>

                <div>
                    <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                        Descripción
                    </label>
                    <textarea
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        rows={3}
                        className="input-field resize-none"
                        placeholder="Descripción opcional de la tarea..."
                    />
                </div>

                <div>
                    <label htmlFor="dueDate" className="block text-sm font-medium text-gray-700 mb-1">
                        Fecha límite *
                    </label>
                    <input
                        type="datetime-local"
                        id="dueDate"
                        name="dueDate"
                        value={formData.dueDate}
                        onChange={handleChange}
                        className="input-field"
                        required
                    />
                </div>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`btn-primary w-full ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                    {isSubmitting ? '⏳ Creando...' : '➕ Crear Tarea'}
                </button>
            </form>
        </div>
    )
}