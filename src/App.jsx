import React from 'react';
import Chat from './assets/Chat.jsx';

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-xl h-[80vh] flex flex-col">
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">Chat con DevSeek R1</h1>
        <Chat />
      </div>
    </div>
  );
}

export default App;