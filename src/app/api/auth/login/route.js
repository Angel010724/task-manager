import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyPassword, generateToken } from '@/lib/auth'

export async function POST(request) {
try {
    const { email, password } = await request.json()

    if (!email || !password) {
    return NextResponse.json(
        { error: 'Email y contraseña son requeridos' },
        { status: 400 }
    )
    }

    // Buscar usuario
    const user = await prisma.user.findUnique({
    where: { email }
    })

    if (!user) {
    return NextResponse.json(
        { error: 'Credenciales inválidas' },
        { status: 401 }
    )
    }

    // Verificar contraseña
    const isValid = await verifyPassword(password, user.password)
    if (!isValid) {
    return NextResponse.json(
        { error: 'Credenciales inválidas' },
        { status: 401 }
    )
    }

    // Generar token
    const token = generateToken({ userId: user.id, email: user.email })

    const response = NextResponse.json(
    { 
        message: 'Login exitoso', 
        user: { id: user.id, name: user.name, email: user.email } 
    },
    { status: 200 }
    )

    // Establecer cookie
    response.cookies.set('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
      maxAge: 60 * 60 * 24 * 7 // 7 días
    })

    return response
} catch (error) {
    console.error('Error en login:', error)
    return NextResponse.json(
    { error: 'Error interno del servidor' },
    { status: 500 }
    )
}
}