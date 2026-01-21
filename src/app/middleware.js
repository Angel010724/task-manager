import { NextResponse } from 'next/server'
import { verifyToken } from './src/lib/auth'

export function middleware(request) {
    const token = request.cookies.get('token')?.value
    const { pathname } = request.nextUrl

    // Rutas protegidas
    if (pathname.startsWith('/dashboard') || pathname.startsWith('/api/tasks')) {
        if (!token) {
            // Si es una API, devolver JSON error en lugar de redirección HTML
            if (pathname.startsWith('/api/')) {
                return NextResponse.json(
                    { error: 'No autorizado - Token requerido' }, 
                    { status: 401 }
                )
            }
            // Si es página, redirigir normalmente
            return NextResponse.redirect(new URL('/login', request.url))
        }

        const decoded = verifyToken(token)
        if (!decoded) {
            // Si es una API, devolver JSON error en lugar de redirección HTML
            if (pathname.startsWith('/api/')) {
                return NextResponse.json(
                    { error: 'No autorizado - Token inválido' }, 
                    { status: 401 }
                )
            }
            // Si es página, redirigir normalmente
            return NextResponse.redirect(new URL('/login', request.url))
        }
    }

    // Redirigir usuarios autenticados lejos del login/register
    if ((pathname === '/login' || pathname === '/register') && token) {
        const decoded = verifyToken(token)
        if (decoded) {
            return NextResponse.redirect(new URL('/dashboard', request.url))
        }
    }

    return NextResponse.next()
}

export const config = {
    matcher: ['/dashboard/:path*', '/api/tasks/:path*', '/login', '/register']
}