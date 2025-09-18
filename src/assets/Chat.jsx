// src/components/Chat.jsx
import React, { useState, useEffect } from 'react';
import { useChat } from '../context/ChatContext.jsx';
import useOllama from '../Api/useOllama.js';
import History from './History.jsx';

const Chat = () => {
    const [input, setInput] = useState('');
    const { dispatch } = useChat();
    const { response, loading, error, generateResponse } = useOllama();

    useEffect(() => {
        if (response) {
            dispatch({ type: 'ADD_MESSAGE', payload: { sender: 'ai', text: response } });
        }
    }, [response, dispatch]);

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!input.trim() || loading) return;

        dispatch({ type: 'ADD_MESSAGE', payload: { sender: 'user', text: input } });
        await generateResponse(input);
        setInput('');
    };

    return (
        <div className="flex flex-col h-full">
            <History />
            {loading && <div className="text-center my-4 text-gray-500">Cargando...</div>}
            {error && <div className="text-red-500 text-center my-4">{error}</div>}

            <form onSubmit={handleSendMessage} className="mt-auto p-4">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Escribe tu mensaje..."
                    className="w-full p-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                    type="submit"
                    disabled={loading}
                    className="mt-2 w-full p-2 bg-blue-500 text-white font-bold rounded-lg shadow hover:bg-blue-600 disabled:bg-gray-400"
                >
                    Enviar
                </button>
            </form>
        </div>
    );
};

export default Chat;