import React, { useState, useEffect, useRef } from 'react';
import { analyzeTranscript } from '../api';
import { Mic, MicOff, Activity, AlertTriangle, CheckCircle, Info } from 'lucide-react';
import ReportGenerator from './ReportGenerator';

export default function LiveAssistant() {
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const recognitionRef = useRef(null);
    const silenceTimer = useRef(null);

    useEffect(() => {
        if ('webkitSpeechRecognition' in window) {
            const recognition = new window.webkitSpeechRecognition();
            recognition.continuous = true;
            recognition.interimResults = true;

            recognition.onresult = (event) => {
                let interimTranscript = '';
                let finalTranscript = '';

                for (let i = event.resultIndex; i < event.results.length; ++i) {
                    if (event.results[i].isFinal) {
                        finalTranscript += event.results[i][0].transcript;
                    } else {
                        interimTranscript += event.results[i][0].transcript;
                    }
                }

                const currentText = finalTranscript || interimTranscript;
                if (currentText) {
                    if (finalTranscript) {
                        setTranscript(prev => prev + ' ' + finalTranscript);
                    }
                    // For demo, we analyze the last chunk
                    handleAnalyze(currentText);
                }
            };

            recognition.onerror = (event) => {
                console.error('Speech recognition error', event.error);
                setIsListening(false);
            };

            recognitionRef.current = recognition;
        } else {
            alert('Web Speech API is not supported in this browser.');
        }
    }, []);

    const handleAnalyze = async (text) => {
        // Debounce analysis to avoid spamming
        if (silenceTimer.current) clearTimeout(silenceTimer.current);

        silenceTimer.current = setTimeout(async () => {
            try {
                const res = await analyzeTranscript(text);
                if (res.suggestions && res.suggestions.length > 0) {
                    setSuggestions(prev => [...res.suggestions, ...prev].slice(0, 5)); // Keep last 5
                }
            } catch (error) {
                console.error("Analysis failed", error);
            }
        }, 1000);
    };

    const toggleListening = () => {
        if (isListening) {
            recognitionRef.current.stop();
        } else {
            recognitionRef.current.start();
        }
        setIsListening(!isListening);
    };

    return (
        <div className="p-6 max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-respondr-blue flex items-center gap-2">
                    <Activity className="animate-pulse" /> Live Assistant
                </h1>
                <button
                    onClick={toggleListening}
                    className={`px-6 py-3 rounded-full font-bold flex items-center gap-2 transition-all ${isListening
                        ? 'bg-red-600 hover:bg-red-700 animate-pulse shadow-[0_0_15px_rgba(220,38,38,0.7)]'
                        : 'bg-respondr-blue hover:bg-blue-600'
                        }`}
                >
                    {isListening ? <><MicOff /> Stop Tuning In</> : <><Mic /> Tune In</>}
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Transcript Panel */}
                <div className="bg-slate-800 p-6 rounded-lg shadow-lg h-96 flex flex-col lg:col-span-2">
                    <h2 className="text-xl font-semibold mb-4 text-slate-300">Live Transcript</h2>
                    <div className="flex-1 overflow-y-auto bg-slate-900/50 p-4 rounded border border-slate-700 font-mono text-sm text-slate-300">
                        {transcript || "Waiting for audio..."}
                    </div>
                </div>

                {/* Suggestions Panel */}
                <div className="bg-slate-800 p-6 rounded-lg shadow-lg h-96 flex flex-col">
                    <h2 className="text-xl font-semibold mb-4 text-slate-300">AI Suggestions</h2>
                    <div className="flex-1 overflow-y-auto space-y-3">
                        {suggestions.map((s, i) => (
                            <div key={i} className={`p-4 rounded border-l-4 flex items-start gap-3 ${s.type === 'critical' ? 'bg-red-900/20 border-red-500' :
                                s.type === 'warning' ? 'bg-yellow-900/20 border-yellow-500' :
                                    'bg-blue-900/20 border-blue-500'
                                }`}>
                                {s.type === 'critical' && <AlertTriangle className="text-red-500 shrink-0" />}
                                {s.type === 'warning' && <Info className="text-yellow-500 shrink-0" />}
                                {s.type === 'action' && <CheckCircle className="text-blue-500 shrink-0" />}
                                {s.type === 'info' && <Info className="text-blue-400 shrink-0" />}

                                <div>
                                    <p className="font-semibold text-slate-200 uppercase text-xs tracking-wider mb-1">{s.type}</p>
                                    <p className="text-slate-300 text-sm">{s.text}</p>
                                </div>
                            </div>
                        ))}
                        {suggestions.length === 0 && (
                            <div className="text-center text-slate-500 mt-10">
                                <Activity size={48} className="mx-auto mb-4 opacity-20" />
                                <p>Listening for medical context...</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Report Generator Panel */}
                <div className="lg:col-span-3 h-[500px]">
                    <ReportGenerator transcript={transcript} />
                </div>
            </div>
        </div>
    );
}
