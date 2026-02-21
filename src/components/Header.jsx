import logo from '../assets/logo.webp';

/**
 * Componente Header - NAFAYZHA
 * Diseño: GOLDEN Standard
 * Enfoque: Limpieza visual y protección de identidad de marca.
 */
export const Header = ({ totalProductos }) => {
  return (
    <header className="sticky top-0 z-50 glass px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Lado Izquierdo: Identidad de Marca */}
        <div className="flex items-center gap-4">
          <div className="relative group">
            {/* Contenedor del Logo con gradiente sutil */}
            <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-brand-pink to-brand-dark p-[2px] shadow-lg transition-transform duration-500 group-hover:scale-105">
              <img 
                src={logo} 
                className="w-full h-full object-cover rounded-full bg-white"
                alt="Logo Nafayzha"
                onError={(e) => e.target.src = 'https://via.placeholder.com/100?text=N'}
              />
            </div>
            
            {/* Indicador de Estado Activo (Simití Online) */}
            <span className="absolute -bottom-0.5 -right-0.5 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-brand-pink border-2 border-white"></span>
            </span>
          </div>

          <div className="flex flex-col">
            <h1 className="text-2xl font-black tracking-tighter text-gray-900 leading-none">
              NAFAYZHA
            </h1>
            <p className="text-[9px] font-bold text-brand-dark uppercase tracking-[0.22em] mt-1.5 italic">
              Manualidades y Variedades
            </p>
          </div>
        </div>

        {/* Lado Derecho: Contador y Ubicación */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex flex-col items-end mr-1">
            <span className="text-[8px] font-bold text-gray-400 uppercase tracking-widest leading-none">
              Catálogo
            </span>
            <span className="text-[10px] font-black text-gray-800 uppercase tracking-tighter">
              Simití, BOL
            </span>
          </div>
          
          {/* Contador de Productos */}
          <div className="bg-brand-light border border-pink-100 px-4 py-2 rounded-2xl shadow-sm flex items-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-brand-pink animate-pulse"></div>
            <span className="text-xs font-black text-brand-dark leading-none">
              {totalProductos}
            </span>
          </div>
        </div>

      </div>
    </header>
  );
};