import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyToken } from '@/lib/auth'
import { sendTaskReminder } from '@/lib/email'

export async function POST(request) {
    try {
        console.log('🔍 POST /api/notifications iniciado')

        // ✅ MEJORADO: Buscar token en cookies Y en Authorization header
        let token = null
        let tokenSource = ''

        // Método 1: Buscar en cookies
        const cookieToken = request.cookies.get('token')?.value
        if (cookieToken) {
            token = cookieToken
            tokenSource = 'cookie'
            console.log('🍪 Token encontrado en cookie')
        }

        // Método 2: Buscar en Authorization header (fallback)
        if (!token) {
            const authHeader = request.headers.get('authorization')
            if (authHeader && authHeader.startsWith('Bearer ')) {
                token = authHeader.substring(7)
                tokenSource = 'authorization header'
                console.log('🔐 Token encontrado en Authorization header')
            }
        }

        // ✅ DEBUGGING: Mostrar información del token
        console.log('🎫 Token source:', tokenSource)
        console.log('🎫 Token presente:', !!token)
        console.log('🎫 Token preview:', token ? token.substring(0, 20) + '...' : 'No token')

        // ✅ VERIFICACIÓN: Token requerido
        if (!token) {
            console.log('❌ No se encontró token en cookies ni en Authorization header')
            return NextResponse.json(
                { 
                    error: 'Token de autenticación requerido',
                    debug: 'Token no encontrado en cookies ni en headers'
                }, 
                { status: 401 }
            )
        }

        // ✅ VERIFICAR TOKEN
        const decoded = verifyToken(token)
        if (!decoded) {
            console.log('❌ Token inválido o expirado')
            return NextResponse.json(
                { 
                    error: 'Token inválido o expirado',
                    debug: 'verifyToken() retornó null/false'
                }, 
                { status: 401 }
            )
        }

        console.log('✅ Usuario autenticado:', decoded.userId)
        console.log('🔍 Verificando tareas para notificaciones...')

        // ✅ MEJORADO: Cálculo de fechas más claro
        const now = new Date()
        const tomorrow = new Date()
        tomorrow.setDate(tomorrow.getDate() + 1)
        tomorrow.setHours(23, 59, 59, 999)

        console.log('📅 Buscando tareas entre:', now.toISOString(), 'y', tomorrow.toISOString())

        const upcomingTasks = await prisma.task.findMany({
            where: {
                userId: decoded.userId,
                status: {
                    in: ['PENDING', 'IN_PROGRESS']
                },
                dueDate: {
                    gte: now,
                    lte: tomorrow
                }
            },
            include: {
                user: {
                    select: {
                        email: true,
                        name: true
                    }
                }
            }
        })

        console.log(`📋 Encontradas ${upcomingTasks.length} tareas próximas a vencer`)

        if (upcomingTasks.length === 0) {
            return NextResponse.json({
                message: 'No hay tareas próximas a vencer',
                count: 0,
                totalTasks: 0,
                userEmail: 'N/A'
            })
        }

        // ✅ ENVIAR NOTIFICACIONES con mejor tracking
        let emailsSent = 0
        let emailsFailed = 0
        const results = []

        for (const task of upcomingTasks) {
            try {
                console.log(`📧 Enviando recordatorio a: ${task.user.email} para tarea: ${task.title}`)
                
                const result = await sendTaskReminder(task.user.email, task)

                if (result.success) {
                    emailsSent++
                    results.push({
                        taskId: task.id,
                        taskTitle: task.title,
                        status: 'sent',
                        method: result.method
                    })
                    console.log(`✅ Email enviado exitosamente para: ${task.title}`)
                } else {
                    emailsFailed++
                    results.push({
                        taskId: task.id,
                        taskTitle: task.title,
                        status: 'failed',
                        error: result.error
                    })
                    console.log(`❌ Error enviando email para tarea ${task.title}:`, result.error)
                }
            } catch (error) {
                emailsFailed++
                results.push({
                    taskId: task.id,
                    taskTitle: task.title,
                    status: 'error',
                    error: error.message
                })
                console.error(`❌ Excepción enviando email para tarea ${task.title}:`, error.message)
            }
        }

        console.log(`📊 Resumen: ${emailsSent} enviados, ${emailsFailed} fallidos`)

        return NextResponse.json({
            message: `Notificaciones procesadas: ${emailsSent} enviadas, ${emailsFailed} fallidas`,
            count: emailsSent,
            failed: emailsFailed,
            totalTasks: upcomingTasks.length,
            userEmail: upcomingTasks[0]?.user?.email || 'N/A',
            results: results
        })

    } catch (error) {
        console.error('❌ Error general en /api/notifications:', error)
        return NextResponse.json(
            { 
                error: 'Error interno del servidor',
                debug: error.message 
            },
            { status: 500 }
        )
    }
}