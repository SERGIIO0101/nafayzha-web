import { useState, useEffect } from 'react';
import Papa from 'papaparse';

export const useInventory = (sheetUrl) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); // Ahora sí manejamos errores

  useEffect(() => {
    // AbortController para evitar memory leaks si el componente se desmonta
    const controller = new AbortController();

    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch(sheetUrl, { signal: controller.signal });
        
        if (!response.ok) throw new Error("No se pudo obtener la base de datos");

        const csvText = await response.text(); // Mucho mejor que usar reader.read()

        Papa.parse(csvText, {
          header: true,
          skipEmptyLines: true,
          transformHeader: (header) => header.trim(), // Limpia espacios en encabezados
          complete: (results) => {
            // Validamos que existan datos antes de guardar
            if (results.data && results.data.length > 0) {
              setData(results.data);
            } else {
              throw new Error("El inventario está vacío");
            }
            setLoading(false);
          },
          error: (err) => {
            throw new Error(err.message);
          }
        });
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.error("Error crítico de inventario:", err);
          setError(err.message);
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => controller.abort(); // Limpieza al desmontar
  }, [sheetUrl]);

  return { data, loading, error };
};