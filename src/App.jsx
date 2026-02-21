import { useState, useMemo } from 'react';
import { useInventory } from './hooks/useInventory';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { CategoryFilter } from './components/CategoryFilter';
import { ProductCard } from './components/ProductCard';

/**
 * NAFAYZHA - Catálogo Digital Luxury
 * Arquitectura: React + Google Sheets (CSV)
 * Desarrollado por: GOLDEN
 */
function App() {
  const SHEET_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQDFUwOJbHIZUm4ElI-7pGWIZIISfTZXBdCZEQRJHdEJC9Js06e626Ve5LGITlJFQFXXoIU1bfsrnjj/pub?output=csv";
  
  const { data: productos = [], loading, error } = useInventory(SHEET_URL);
  
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [sortOrder, setSortOrder] = useState("default");

  // 1. Extracción de categorías únicas con limpieza de espacios
  const categorias = useMemo(() => {
    const rawCats = productos
      .filter(p => p.Visible?.trim().toUpperCase() !== 'NO')
      .map(p => p.Categoria?.trim())
      .filter(Boolean);
    return [...new Set(rawCats)];
  }, [productos]);

  // 2. Procesamiento de productos (Filtrado, Visibilidad y Ordenamiento)
  const productosProcesados = useMemo(() => {
    let resultado = productos.filter(p => {
      const nombre = (p.Nombre || "").toLowerCase();
      const busqueda = searchQuery.toLowerCase();
      const visible = p.Visible?.trim().toUpperCase() !== 'NO';
      
      const coincideBusqueda = nombre.includes(busqueda);
      const coincideCategoria = activeCategory === "Todos" || p.Categoria?.trim() === activeCategory;
      
      return coincideBusqueda && coincideCategoria && visible;
    });

    if (sortOrder !== "default") {
      resultado.sort((a, b) => {
        const parsePrecio = (val) => parseFloat(val?.toString().replace(/[^0-9.-]+/g, "")) || 0;
        const precioA = parsePrecio(a.Precio);
        const precioB = parsePrecio(b.Precio);
        return sortOrder === "asc" ? precioA - precioB : precioB - precioA;
      });
    }

    return resultado;
  }, [productos, searchQuery, activeCategory, sortOrder]);

  // Estado de Carga
  if (loading) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white">
      <div className="w-12 h-12 border-4 border-pink-50 border-t-brand-pink rounded-full animate-spin"></div>
      <p className="mt-4 text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">Cargando Colección</p>
    </div>
  );

  // Estado de Error (Falla en el enlace de Sheets)
  if (error) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-6 text-center">
      <p className="text-sm text-gray-600 font-bold uppercase tracking-widest">Error de conexión con el inventario</p>
      <button 
        onClick={() => window.location.reload()} 
        className="mt-6 text-brand-pink font-black text-[10px] uppercase tracking-widest border-b-2 border-brand-pink pb-1"
      >
        Reintentar carga
      </button>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FCFCFC]">
      {/* Top Bar Logística */}
      <div className="bg-brand-dark py-2.5 px-4 text-center sticky top-0 z-50 shadow-sm">
        <p className="text-[9px] font-black text-white uppercase tracking-[0.25em]">
          Envíos personalizados en Simití — Hecho con amor
        </p>
      </div>

      <Header totalProductos={productosProcesados.length} />
      
      <main className="flex-grow max-w-7xl mx-auto w-full pb-20">
        <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        
        <div className="px-6 mt-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <CategoryFilter 
            categorias={categorias} 
            activeCategory={activeCategory} 
            setActiveCategory={setActiveCategory} 
          />
          
          <div className="flex justify-end">
            <select 
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="bg-white border border-pink-100 text-[10px] font-bold uppercase tracking-widest px-5 py-3 rounded-xl shadow-sm focus:outline-none text-gray-700 hover:border-brand-pink transition-all appearance-none cursor-pointer"
            >
              <option value="default">Ordenar por</option>
              <option value="asc">Menor precio</option>
              <option value="desc">Mayor precio</option>
            </select>
          </div>
        </div>

        {/* Grid de Productos */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 px-4 mt-10">
          {productosProcesados.map((prod) => (
            <div key={prod.ID || Math.random()} className="animate-reveal">
              <ProductCard producto={prod} />
            </div>
          ))}
        </div>

        {/* Estado Vacío */}
        {productosProcesados.length === 0 && (
          <div className="text-center py-40 px-10">
            <p className="text-gray-400 font-bold uppercase text-[10px] tracking-[0.2em]">
              Sin resultados para esta búsqueda
            </p>
            <p className="text-gray-300 text-[10px] mt-2 uppercase tracking-widest">
              Prueba con otros términos o categorías
            </p>
          </div>
        )}

        {/* Sección Pedidos Especiales */}
        <section className="mt-24 px-6 py-24 border-t border-pink-50 text-center bg-gradient-to-b from-transparent to-white">
          <h3 className="text-xl font-bold text-gray-900 tracking-tight uppercase">Diseños Exclusivos</h3>
          <p className="text-[11px] text-gray-500 mt-4 mb-10 max-w-xs mx-auto leading-relaxed uppercase tracking-wider font-medium">
            Si tienes una idea específica, nuestro equipo la hace realidad con materiales de alta calidad.
          </p>
          <button 
            onClick={() => window.open('https://wa.me/573183329442?text=Hola!%20Deseo%20cotizar%20un%20diseño%20personalizado', '_blank')}
            className="text-[10px] font-black uppercase tracking-[0.35em] text-brand-dark border-b-2 border-brand-pink/40 pb-2 hover:border-brand-dark transition-all"
          >
            Consultar pedido único
          </button>
        </section>
      </main>

      {/* Footer Estilizado */}
      <footer className="w-full py-16 border-t border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center gap-8">
          <div className="text-center">
            <p className="text-[13px] font-black text-gray-900 uppercase tracking-[0.7em]">NAFAYZHA</p>
            <p className="text-[9px] text-brand-pink font-bold uppercase tracking-[0.3em] mt-2">Simití, Bolívar - Colombia</p>
          </div>
          <div className="flex flex-col items-center gap-1.5 opacity-30">
            <span className="text-[7px] font-black uppercase tracking-[0.5em]">Digital Architecture by</span>
            <span className="text-[11px] font-black italic tracking-tighter text-gray-900">GOLDEN</span>
          </div>
        </div>
      </footer>

      {/* Botón de Acción Permanente */}
      <button 
        onClick={() => window.open('https://wa.me/573183329442?text=Hola!%20Deseo%20hacer%20un%20pedido%20especial', '_blank')}
        className="fixed bottom-8 right-8 z-[60] bg-gray-900 text-white px-7 py-4 rounded-2xl shadow-2xl text-[10px] font-black uppercase tracking-[0.2em] active:scale-95 transition-all hover:bg-brand-dark"
      >
        Escríbenos
      </button>
    </div>
  );
}

export default App;