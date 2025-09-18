import { useState, useCallback } from 'react';
import axios from 'axios';

const useOllama = () => {
    const [response, setResponse] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const generateResponse = useCallback(async (prompt) => {
        setLoading(true);
        setError(null);
        try {
            const res = await axios.post('http://localhost:11434/api/generate', {
                model: 'devseek/devseek-r1:1.1b-instruct-q4_K_M',
                prompt: prompt,
                stream: false,
            });
            setResponse(res.data.response);
        } catch (err) {
            setError('Error al comunicarse con Ollama. Asegúrate de que el servidor está corriendo.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, []);

    return { response, loading, error, generateResponse };
};

export default useOllama;