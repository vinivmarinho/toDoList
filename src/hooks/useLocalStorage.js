import { useEffect, useState } from "react";

export default function useLocalStorage (key, initialValue) {
    // Seta o estado
    const [value, setValue] = useState(() => {
        try{
            // Busca item dentro de localStorage através de uma key e se ele existir, mostra o valor, se não, mostra o primeiro valor
            const savedValue = localStorage.getItem(key);
            return savedValue ? JSON.parse(savedValue) : initialValue;
            // Se der erro, retorna o valor inicial
        } catch {
            return initialValue
        }
    });
    // UseEffect é chamado sempre que key e value mudarem
    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(value));
    }, [key, value]) ;
    return [value, setValue];
}