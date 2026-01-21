import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-slate-900 to-purple-900 relative overflow-hidden">
      {/* Efectos de fondo animados */}
      <div className="absolute inset-0">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-gradient-to-r from-blue-500/30 to-purple-600/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/3 -right-40 w-96 h-96 bg-gradient-to-l from-purple-600/40 to-blue-500/40 rounded-full blur-3xl animate-bounce" style={{ animationDuration: '4s' }}></div>
        <div className="absolute -bottom-20 left-1/3 w-72 h-72 bg-gradient-to-t from-blue-400/20 to-purple-500/20 rounded-full blur-3xl animate-ping" style={{ animationDuration: '5s' }}></div>
      </div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="max-w-6xl mx-auto text-center">
          
          {/* Hero Section */}
          <div className="mb-20">
            {/* Logo con efectos */}
            <div className="relative inline-block mb-8">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl blur-xl opacity-75 animate-pulse"></div>
              <div className="relative bg-gradient-to-r from-blue-500 to-purple-600 p-6 rounded-3xl shadow-2xl">
                <span className="text-5xl drop-shadow-lg">📋</span>
              </div>
            </div>
            
            {/* Título principal */}
            <h1 className="text-7xl md:text-9xl font-black mb-6 relative">
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-pulse bg-[length:200%_200%] animate-gradient">
                TASK
              </span>
              <br />
              <span className="bg-gradient-to-l from-purple-600 via-blue-500 to-cyan-400 bg-clip-text text-transparent bg-[length:200%_200%] animate-gradient">
                MANAGER
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-3xl -z-10 animate-pulse"></div>
            </h1>
            
            <div className="relative">
              <p className="text-2xl md:text-3xl text-white/90 mb-8 max-w-4xl mx-auto font-light leading-relaxed">
                🚀 <strong>La revolución en gestión de tareas está aquí</strong>
                <br />
                <span className="text-cyan-300 font-bold animate-pulse">¡Domina tu productividad como nunca antes!</span>
              </p>
              <div className="w-32 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full animate-pulse"></div>
            </div>
          </div>

          {/* Cards con efectos 3D */}
          <div className="grid md:grid-cols-3 gap-8 mb-20 [perspective:1000px]">
            
            {/* Card 1 */}
            <div className="group relative transform hover:scale-110 hover:[transform-style:preserve-3d] hover:[transform:perspective(1000px)_rotateY(10deg)_scale(1.05)] transition-all duration-500">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl blur-xl opacity-75 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative bg-black/80 backdrop-blur-xl p-8 rounded-3xl border border-blue-500/30 shadow-2xl group-hover:border-blue-400 transition-all duration-300">
                <div className="text-6xl mb-6 animate-bounce">📝</div>
                <h3 className="text-2xl font-bold text-white mb-4">GESTIÓN TOTAL</h3>
                <p className="text-blue-200 text-lg leading-relaxed">
                  Sistema de tareas con IA integrada y automatización completa
                </p>
                <div className="mt-6 flex justify-center">
                  <div className="w-16 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full group-hover:w-24 transition-all duration-300"></div>
                </div>
              </div>
            </div>
            
            {/* Card 2 */}
            <div className="group relative transform hover:scale-110 hover:[transform-style:preserve-3d] hover:[transform:perspective(1000px)_rotateY(10deg)_scale(1.05)] transition-all duration-500 delay-100">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl blur-xl opacity-75 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative bg-black/80 backdrop-blur-xl p-8 rounded-3xl border border-purple-500/30 shadow-2xl group-hover:border-purple-400 transition-all duration-300">
                <div className="text-6xl mb-6 animate-bounce [animation-delay:0.5s]">📧</div>
                <h3 className="text-2xl font-bold text-white mb-4">SMART ALERTS</h3>
                <p className="text-purple-200 text-lg leading-relaxed">
                  Notificaciones inteligentes que se adaptan a tu ritmo de trabajo
                </p>
                <div className="mt-6 flex justify-center">
                  <div className="w-16 h-1 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full group-hover:w-24 transition-all duration-300"></div>
                </div>
              </div>
            </div>
            
            {/* Card 3 */}
            <div className="group relative transform hover:scale-110 hover:[transform-style:preserve-3d] hover:[transform:perspective(1000px)_rotateY(10deg)_scale(1.05)] transition-all duration-500 delay-200">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-3xl blur-xl opacity-75 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative bg-black/80 backdrop-blur-xl p-8 rounded-3xl border border-cyan-500/30 shadow-2xl group-hover:border-cyan-400 transition-all duration-300">
                <div className="text-6xl mb-6 animate-bounce [animation-delay:1s]">📊</div>
                <h3 className="text-2xl font-bold text-white mb-4">ANALYTICS PRO</h3>
                <p className="text-cyan-200 text-lg leading-relaxed">
                  Dashboard avanzado con métricas en tiempo real y predicciones
                </p>
                <div className="mt-6 flex justify-center">
                  <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full group-hover:w-24 transition-all duration-300"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Botones principales */}
          <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
            
            {/* Botón principal */}
            <Link 
              href="/register"
              className="group relative inline-block"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl blur-xl opacity-75 group-hover:opacity-100 transition-opacity duration-300 animate-pulse"></div>
              <div className="relative bg-gradient-to-r from-blue-500 to-purple-600 px-12 py-6 rounded-2xl font-black text-2xl text-white shadow-2xl transform group-hover:scale-110 group-hover:-translate-y-2 transition-all duration-300 flex items-center gap-3">
                <span className="text-3xl animate-spin">🚀</span>
                INICIAR MISIÓN
                {/* Efectos de partículas */}
                <div className="absolute -top-2 -right-2 w-4 h-4 bg-cyan-400 rounded-full animate-ping"></div>
                <div className="absolute -bottom-2 -left-2 w-3 h-3 bg-pink-400 rounded-full animate-ping [animation-delay:0.5s]"></div>
              </div>
            </Link>
            
            {/* Botón secundario */}
            <Link 
              href="/login"
              className="group relative inline-block"
            >
              <div className="absolute inset-0 border-2 border-cyan-400 rounded-2xl animate-pulse"></div>
              <div className="relative bg-black/90 backdrop-blur-xl border-2 border-cyan-400/50 px-12 py-6 rounded-2xl font-bold text-2xl text-cyan-400 shadow-2xl group-hover:bg-cyan-400/10 group-hover:border-cyan-300 group-hover:text-cyan-300 transform group-hover:scale-105 transition-all duration-300 flex items-center gap-3">
                <span className="text-3xl">🔑</span>
                ACCESO DIRECTO
              </div>
            </Link>
          </div>

        </div>
      </div>


    </div>
  )
}