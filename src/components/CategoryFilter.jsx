export const CategoryFilter = ({ categorias, activeCategory, setActiveCategory }) => {
  return (
    <div className="w-full py-4 overflow-hidden">
      {/* Ajuste de padding: px-4 y snap-x para que los botones 
          "salten" a su posición al desplazarse en móvil.
      */}
      <div className="flex overflow-x-auto gap-3 px-4 pb-2 no-scrollbar scroll-smooth snap-x">
        <button
          onClick={() => setActiveCategory("Todos")}
          className={`flex-none px-7 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 snap-start ${
            activeCategory === "Todos"
              ? "bg-brand-pink text-white shadow-lg shadow-pink-100 scale-105"
              : "bg-white text-gray-400 border border-pink-50 hover:border-pink-200"
          }`}
        >
          Todos
        </button>
        
        {categorias.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`flex-none px-7 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 snap-start ${
              activeCategory === cat
                ? "bg-brand-pink text-white shadow-lg shadow-pink-100 scale-105"
                : "bg-white text-gray-400 border border-pink-50 hover:border-pink-200"
            }`}
          >
            {cat}
          </button>
        ))}
        {/* Espaciador final para que la última categoría no pegue al borde */}
        <div className="flex-none w-4" />
      </div>
    </div>
  );
};