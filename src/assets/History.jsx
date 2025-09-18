import React from 'react';
import { useChat } from '../context/ChatContext.jsx';

const History = () => {
    const { state } = useChat();

    return (
        <div className="flex flex-col space-y-4 overflow-y-auto h-96 p-4">
            {state.history.map((msg, index) => (
                <div
                    key={index}
                    className={`p-4 rounded-lg shadow ${msg.sender === 'user' ? 'bg-indigo-500 text-white self-end' : 'bg-gray-200 text-gray-800 self-start'}`}
                >
                    <div className="font-bold mb-1">{msg.sender === 'user' ? 'Tú' : 'IA'}</div>
                    <div>{msg.text}</div>
                </div>
            ))}
        </div>
    );
};

export default History;