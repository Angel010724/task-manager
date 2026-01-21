import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { hashPassword, generateToken } from '@/lib/auth'

export async function POST(request) {
    try {
        const { name, email, password } = await request.json()

        // Validaciones básicas
        if (!name || !email || !password) {
            return NextResponse.json(
                { error: 'Todos los campos son requeridos' },
                { status: 400 }
            )
        }

        if (password.length < 6) {
            return NextResponse.json(
                { error: 'La contraseña debe tener al menos 6 caracteres' },
                { status: 400 }
            )
        }

        // ✅ Verificar si el usuario ya existe (por email O por name si también es único)
        const existingUser = await prisma.user.findFirst({
            where: {
                OR: [
                    { email },
                    // Descomenta la siguiente línea si 'name' también debe ser único
                    // { name }
                ]
            }
        })

        if (existingUser) {
            return NextResponse.json(
                { error: existingUser.email === email ? 'El email ya está registrado' : 'El usuario ya existe' },
                { status: 400 }
            )
        }

        // Crear usuario
        const hashedPassword = await hashPassword(password)
        const user = await prisma.user.create({
            data: {
                name,
                email, 
                password: hashedPassword
            },
            select: {
                id: true,
                name: true,
                email: true
            }
        })

    // Generar token
    const token = generateToken({ userId: user.id, email: user.email })

    const response = NextResponse.json(
    { message: 'Usuario registrado exitosamente', user },
    { status: 201 }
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
    console.error('Error en registro:', error)
    return NextResponse.json(
    { error: 'Error interno del servidor' },
    { status: 500 }
    )
}
}