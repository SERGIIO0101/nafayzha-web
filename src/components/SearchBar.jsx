export const SearchBar = ({ searchQuery, setSearchQuery }) => {
  return (
    <div className="px-4 my-6">
      <div className="relative group">
        <input
          type="text"
          placeholder="¿Qué estás buscando hoy?"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          // Desactivamos ruidos del sistema para mejor UX de búsqueda
          autoComplete="off"
          autoCorrect="off"
          spellCheck="false"
          /* text-base (16px) evita el molesto auto-zoom de iOS */
          className="w-full bg-gray-50 border-2 border-pink-50 focus:border-brand-pink focus:bg-white p-4 pr-12 rounded-[1.5rem] outline-none transition-all text-base text-gray-800 shadow-sm placeholder:text-gray-400 placeholder:font-medium"
        />
        
        {/* Botón dinámico: Lupa o X para limpiar */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center">
          {searchQuery ? (
            <button 
              onClick={() => setSearchQuery("")}
              className="p-1 hover:bg-gray-100 rounded-full transition-colors text-brand-pink"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </button>
          ) : (
            <div className="text-gray-300 pointer-events-none">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};