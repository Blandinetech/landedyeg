import { useState, useEffect } from 'react';

export default function useLocalStorage(key) {
    
    const [token, setToken] = useState(() => {
        return localStorage.getItem(key) || "";
    });
    
    // Whenever the token changes, update localStorage
    useEffect(() => {
        if(token) {
            localStorage.setItem(key, token);
        } else {
            localStorage.removeItem(key);

        }
    }, [token]);

    return [token, setToken];
}