import React from 'react';

/**
 * ProductCard Corregida y Optimizada
 * - Formateo de moneda automático (COP)
 * - Mensaje de WhatsApp estructurado para ventas
 * - Optimización de rendimiento y accesibilidad
 */
export const ProductCard = ({ producto }) => {
  // 1. Limpieza y validación de datos básicos
  const nombre = (producto.Nombre || "Producto sin nombre").trim();
  const categoria = (producto.Categoria || "General").trim();
  const id = producto.ID || "N/A";
  
  // 2. Formateador de moneda (Configurado para Colombia)
  const formatCurrency = (valor) => {
    const numero = parseFloat(valor?.toString().replace(/[^0-9.-]+/g, "")) || 0;
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(numero);
  };

  const precioFinal = formatCurrency(producto.Precio);

  // 3. Lógica de pedido por WhatsApp mejorada
  const handleOrder = () => {
    const nroWhatsApp = "573183329442";
    const mensaje = `¡Hola Nafayzha! 👋
Me interesa este producto de tu catálogo:

*Producto:* ${nombre}
*Precio:* ${precioFinal}
*ID:* ${id}

¿Está disponible?`;

    const url = `https://wa.me/${nroWhatsApp}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="group relative bg-white/60 backdrop-blur-sm rounded-[2.5rem] p-3 transition-all duration-500 hover:bg-white hover:shadow-2xl hover:-translate-y-2 border border-transparent hover:border-pink-50">
      
      {/* Etiqueta de Categoría */}
      <div className="absolute top-5 left-5 z-10">
        <span className="bg-brand-pink/90 backdrop-blur-md text-[9px] font-black text-white px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">
          {categoria}
        </span>
      </div>

      {/* Contenedor de Imagen */}
      <div className="aspect-square overflow-hidden rounded-[2rem] bg-gray-100 relative">
        <img 
          src={producto.Imagen || 'https://via.placeholder.com/400?text=Sin+Imagen'} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
          alt={`Imagen de ${nombre}`}
          loading="lazy" // Optimización para móviles
        />
      </div>

      {/* Información del Producto */}
      <div className="px-2 py-4 text-center">
        <h3 className="text-sm font-bold text-gray-800 line-clamp-2 min-h-[2.5rem] group-hover:text-brand-dark transition-colors leading-tight">
          {nombre}
        </h3>
        
        <div className="mt-2 flex items-center justify-center gap-1">
          <span className="text-xl font-black text-gray-900 tracking-tighter">
            {precioFinal}
          </span>
        </div>

        {/* Botón de Acción (Visible siempre en móvil, hover en desktop) */}
        <button 
          onClick={handleOrder}
          className="mt-4 w-full bg-gray-900 text-white py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg hover:bg-brand-dark transition-all flex items-center justify-center gap-2 active:scale-95 group-hover:opacity-100 lg:opacity-90"
        >
          Pedir por WhatsApp
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
          </svg>
        </button>
      </div>
    </div>
  );
};