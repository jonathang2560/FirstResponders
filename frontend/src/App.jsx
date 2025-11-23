import React, { useState } from 'react';
import ProtocolManager from './components/ProtocolManager';
import LiveAssistant from './components/LiveAssistant';

function App() {
    const [activeTab, setActiveTab] = useState('assistant');

    return (
        <div className="min-h-screen bg-respondr-dark text-white">
            <nav className="bg-slate-900 border-b border-slate-800 p-4 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-respondr-blue rounded-lg flex items-center justify-center font-bold text-xl">R</div>
                        <span className="text-xl font-bold">Respondr</span>
                    </div>
                    <div className="flex gap-4">
                        <button
                            onClick={() => setActiveTab('assistant')}
                            className={`px-4 py-2 rounded-lg transition-colors ${activeTab === 'assistant' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'}`}
                        >
                            Live Assistant
                        </button>
                        <button
                            onClick={() => setActiveTab('protocols')}
                            className={`px-4 py-2 rounded-lg transition-colors ${activeTab === 'protocols' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'}`}
                        >
                            Protocols
                        </button>
                    </div>
                </div>
            </nav>

            <main className="py-8">
                {activeTab === 'assistant' ? <LiveAssistant /> : <ProtocolManager />}
            </main>
        </div>
    );
}

export default App;
