import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyToken } from '@/lib/auth'

// Obtener tareas del usuario
export async function GET(request) {
    try {
        const token = request.cookies.get('token')?.value
        const decoded = verifyToken(token)

        if (!decoded) {
            return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
        }

        const { searchParams } = new URL(request.url)
        const status = searchParams.get('status')

        const where = {
            userId: decoded.userId,
            ...(status && status !== 'all' ? { status: status.toUpperCase() } : {})
        }

        const tasks = await prisma.task.findMany({
            where,
            orderBy: { dueDate: 'asc' }
        })

        return NextResponse.json(tasks)
    } catch (error) {
        console.error('Error obteniendo tareas:', error)
        return NextResponse.json(
            { error: 'Error interno del servidor' },
            { status: 500 }
        )
    }
}

// Crear nueva tarea
export async function POST(request) {
    try {
        const token = request.cookies.get('token')?.value
        const decoded = verifyToken(token)

        if (!decoded) {
            return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
        }

        const { title, description, dueDate } = await request.json()

        if (!title || !dueDate) {
            return NextResponse.json(
                { error: 'Título y fecha límite son requeridos' },
                { status: 400 }
            )
        }

        const task = await prisma.task.create({
            data: {
                title,
                description: description || '',
                dueDate: new Date(dueDate),
                userId: decoded.userId
            }
        })

        return NextResponse.json(task, { status: 201 })
    } catch (error) {
        console.error('Error creando tarea:', error)
        return NextResponse.json(
            { error: 'Error interno del servidor' },
            { status: 500 }
        )
    }
}

// Actualizar tarea
export async function PUT(request) {
    try {
        const token = request.cookies.get('token')?.value
        const decoded = verifyToken(token)

        if (!decoded) {
            return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
        }

        const { id, title, description, status, dueDate } = await request.json()

        const task = await prisma.task.findFirst({
            where: { id, userId: decoded.userId }
        })

        if (!task) {
            return NextResponse.json(
                { error: 'Tarea no encontrada' },
                { status: 404 }
            )
        }

        const updatedTask = await prisma.task.update({
            where: { id },
            data: {
                ...(title && { title }),
                ...(description !== undefined && { description }),
                ...(status && { status }),
                ...(dueDate && { dueDate: new Date(dueDate) })
            }
        })

        return NextResponse.json(updatedTask)
    } catch (error) {
        console.error('Error actualizando tarea:', error)
        return NextResponse.json(
            { error: 'Error interno del servidor' },
            { status: 500 }
        )
    }
}

// Eliminar tarea
export async function DELETE(request) {
    try {
        const token = request.cookies.get('token')?.value
        const decoded = verifyToken(token)

        if (!decoded) {
            return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
        }

        const { searchParams } = new URL(request.url)
        const id = searchParams.get('id')
        const deleteCompleted = searchParams.get('deleteCompleted')

        if (deleteCompleted === 'true') {
            // Eliminar todas las tareas completadas
            await prisma.task.deleteMany({
                where: {
                    userId: decoded.userId,
                    status: 'COMPLETED'
                }
            })
            return NextResponse.json({ message: 'Tareas completadas eliminadas' })
        } else if (id) {
            // Eliminar tarea específica
            const task = await prisma.task.findFirst({
                where: { id, userId: decoded.userId }
            })

            if (!task) {
                return NextResponse.json(
                    { error: 'Tarea no encontrada' },
                    { status: 404 }
                )
            }

            await prisma.task.delete({ where: { id } })
            return NextResponse.json({ message: 'Tarea eliminada' })
        }

        return NextResponse.json(
            { error: 'ID de tarea requerido' },
            { status: 400 }
        )
    } catch (error) {
        console.error('Error eliminando tarea:', error)
        return NextResponse.json(
            { error: 'Error interno del servidor' },
            { status: 500 }
        )
    }
}