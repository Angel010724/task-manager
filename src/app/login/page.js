'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Toast from '@/components/Toast'

export default function LoginPage() {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    })
    const [isLoading, setIsLoading] = useState(false)
    const [toast, setToast] = useState(null)
    const [showPassword, setShowPassword] = useState(false)
    const [focusedField, setFocusedField] = useState(null)
    const router = useRouter()

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsLoading(true)

        try {
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            })

            const data = await response.json()

            if (response.ok) {
                setToast({ message: '¡Inicio de sesión exitoso!', type: 'success' })
                setTimeout(() => {
                    router.push('/dashboard')
                }, 1500)
            } else {
                setToast({ message: data.error || 'Error en el inicio de sesión', type: 'error' })
            }
        } catch (error) {
            console.error('Error:', error)
            setToast({ message: 'Error de conexión', type: 'error' })
        } finally {
            setIsLoading(false)
        }
    }

    const containerStyle = {
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    }

    const cardStyle = {
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(20px)',
        borderRadius: '20px',
        padding: '40px',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
        width: '100%',
        maxWidth: '400px',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        boxSizing: 'border-box'
    }

    const titleStyle = {
        fontSize: '32px',
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: '10px',
        background: 'linear-gradient(135deg, #667eea, #764ba2)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text'
    }

    const subtitleStyle = {
        color: '#666',
        textAlign: 'center',
        marginBottom: '30px',
        fontSize: '14px'
    }

    const inputGroupStyle = {
        marginBottom: '20px'
    }

    const labelStyle = {
        display: 'block',
        marginBottom: '8px',
        color: '#333',
        fontSize: '14px',
        fontWeight: '500'
    }

    const inputStyle = (focused) => ({
        width: '100%',
        padding: '12px 16px',
        border: focused ? '2px solid #667eea' : '2px solid #e1e5e9',
        borderRadius: '12px',
        fontSize: '16px',
        transition: 'all 0.3s ease',
        outline: 'none',
        background: '#fff',
        boxShadow: focused ? '0 0 0 3px rgba(102, 126, 234, 0.1)' : 'none'
    })

    const passwordContainerStyle = {
        position: 'relative',
        width: '100%',
        boxSizing: 'border-box'
    }

    const showPasswordButtonStyle = {
        position: 'absolute',
        right: '12px',
        top: '50%',
        transform: 'translateY(-50%)',
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        fontSize: '18px',
        padding: '4px'
    }

    const buttonStyle = {
        width: '100%',
        padding: '14px',
        background: isLoading 
            ? 'linear-gradient(135deg, #999, #777)' 
            : 'linear-gradient(135deg, #667eea, #764ba2)',
        color: 'white',
        border: 'none',
        borderRadius: '12px',
        fontSize: '16px',
        fontWeight: '600',
        cursor: isLoading ? 'not-allowed' : 'pointer',
        transition: 'all 0.3s ease',
        marginTop: '10px',
        transform: 'translateY(0)',
        boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)'
    }

    const linkStyle = {
        color: '#667eea',
        textDecoration: 'none',
        fontWeight: '500'
    }

    const dividerStyle = {
        margin: '30px 0',
        textAlign: 'center',
        position: 'relative',
        color: '#999',
        fontSize: '14px'
    }

    const dividerLineStyle = {
        position: 'absolute',
        top: '50%',
        left: 0,
        right: 0,
        height: '1px',
        background: 'linear-gradient(to right, transparent, #ddd, transparent)',
        zIndex: 1
    }

    const dividerTextStyle = {
        background: 'rgba(255, 255, 255, 0.95)',
        padding: '0 15px',
        position: 'relative',
        zIndex: 2
    }

    return (
        <div style={containerStyle}>
            <div style={cardStyle}>
                {/* Header */}
                <div style={{ marginBottom: '30px' }}>
                    <div style={{
                        width: '60px',
                        height: '60px',
                        background: 'linear-gradient(135deg, #667eea, #764ba2)',
                        borderRadius: '15px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 20px',
                        fontSize: '24px'
                    }}>
                        📝
                    </div>
                    <h1 style={titleStyle}>TaskManager</h1>
                    <p style={subtitleStyle}>Inicia sesión para continuar</p>
                </div>

                <form onSubmit={handleSubmit}>
                    {/* Email Field */}
                    <div style={inputGroupStyle}>
                        <label htmlFor="email" style={labelStyle}>
                            Correo electrónico
                        </label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            onFocus={() => setFocusedField('email')}
                            onBlur={() => setFocusedField(null)}
                            style={inputStyle(focusedField === 'email')}
                            placeholder="tu@email.com"
                            required
                        />
                    </div>

                    {/* Password Field */}
                    <div style={inputGroupStyle}>
                        <label htmlFor="password" style={labelStyle}>
                            Contraseña
                        </label>
                        <div style={passwordContainerStyle}>
                            <input
                                type={showPassword ? "text" : "password"}
                                id="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                onFocus={() => setFocusedField('password')}
                                onBlur={() => setFocusedField(null)}
                                style={{
                                    ...inputStyle(focusedField === 'password'),
                                    paddingRight: '50px'
                                }}
                                placeholder="Tu contraseña"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                style={showPasswordButtonStyle}
                            >
                                {showPassword ? '👁️' : '🙈'}
                            </button>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={isLoading}
                        style={buttonStyle}
                        onMouseEnter={(e) => {
                            if (!isLoading) {
                                e.target.style.transform = 'translateY(-2px)'
                                e.target.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.6)'
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (!isLoading) {
                                e.target.style.transform = 'translateY(0)'
                                e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.4)'
                            }
                        }}
                    >
                        {isLoading ? (
                            <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <span style={{
                                    width: '16px',
                                    height: '16px',
                                    border: '2px solid rgba(255,255,255,0.3)',
                                    borderTop: '2px solid white',
                                    borderRadius: '50%',
                                    animation: 'spin 1s linear infinite',
                                    marginRight: '8px'
                                }}></span>
                                Iniciando...
                            </span>
                        ) : (
                            '🔑 Iniciar Sesión'
                        )}
                    </button>
                </form>

                {/* Divider */}
                <div style={dividerStyle}>
                    <div style={dividerLineStyle}></div>
                    <span style={dividerTextStyle}>o</span>
                </div>

                {/* Register Link */}
                <div style={{ textAlign: 'center', marginBottom: '15px' }}>
                    <span style={{ color: '#666', fontSize: '14px' }}>
                        ¿No tienes una cuenta?{' '}
                        <Link href="/register" style={linkStyle}>
                            Regístrate
                        </Link>
                    </span>
                </div>

                {/* Forgot Password Link */}
                <div style={{ textAlign: 'center' }}>
                    <Link 
                        href="/forgot-password" 
                        style={{ color: '#999', fontSize: '14px', textDecoration: 'none' }}
                    >
                        ¿Olvidaste tu contraseña?
                    </Link>
                </div>
            </div>

            {toast && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onClose={() => setToast(null)}
                />
            )}

            <style jsx>{`
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    )
}