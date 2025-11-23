import React, { useState } from 'react';
import { uploadProtocol, searchProtocol } from '../api';
import { Upload, Search, FileText, AlertCircle } from 'lucide-react';

export default function ProtocolManager() {
    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [uploadStatus, setUploadStatus] = useState(null);
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [searching, setSearching] = useState(false);

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const handleUpload = async () => {
        if (!file) return;
        setUploading(true);
        setUploadStatus(null);
        try {
            const res = await uploadProtocol(file);
            setUploadStatus({ type: 'success', message: res.message });
        } catch (error) {
            setUploadStatus({ type: 'error', message: 'Upload failed' });
        } finally {
            setUploading(false);
        }
    };

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!query) return;
        setSearching(true);
        try {
            const res = await searchProtocol(query);
            setResults(res.results);
        } catch (error) {
            console.error(error);
        } finally {
            setSearching(false);
        }
    };

    return (
        <div className="p-6 max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-8 text-respondr-blue">Protocol Manager</h1>

            {/* Upload Section */}
            <div className="bg-slate-800 p-6 rounded-lg mb-8 shadow-lg">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Upload size={20} /> Upload Protocol
                </h2>
                <div className="flex gap-4 items-center">
                    <input
                        type="file"
                        accept=".pdf"
                        onChange={handleFileChange}
                        className="block w-full text-sm text-slate-300
              file:mr-4 file:py-2 file:px-4
              file:rounded-full file:border-0
              file:text-sm file:font-semibold
              file:bg-respondr-blue file:text-white
              hover:file:bg-blue-600"
                    />
                    <button
                        onClick={handleUpload}
                        disabled={!file || uploading}
                        className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg disabled:opacity-50 transition-colors"
                    >
                        {uploading ? 'Uploading...' : 'Upload'}
                    </button>
                </div>
                {uploadStatus && (
                    <div className={`mt-4 p-3 rounded flex items-center gap-2 ${uploadStatus.type === 'success' ? 'bg-green-900/50 text-green-200' : 'bg-red-900/50 text-red-200'
                        }`}>
                        {uploadStatus.type === 'success' ? <FileText size={16} /> : <AlertCircle size={16} />}
                        {uploadStatus.message}
                    </div>
                )}
            </div>

            {/* Search Section */}
            <div className="bg-slate-800 p-6 rounded-lg shadow-lg">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Search size={20} /> Search Protocols
                </h2>
                <form onSubmit={handleSearch} className="flex gap-4 mb-6">
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="e.g., Chest Pain treatment..."
                        className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 focus:outline-none focus:border-respondr-blue text-white"
                    />
                    <button
                        type="submit"
                        disabled={searching}
                        className="bg-respondr-blue hover:bg-blue-600 text-white px-6 py-2 rounded-lg disabled:opacity-50 transition-colors"
                    >
                        {searching ? 'Searching...' : 'Search'}
                    </button>
                </form>

                <div className="space-y-4">
                    {results.map((result, index) => (
                        <div key={index} className="bg-slate-700/50 p-4 rounded border-l-4 border-respondr-blue">
                            <p className="text-slate-300 whitespace-pre-wrap">{result}</p>
                        </div>
                    ))}
                    {results.length === 0 && !searching && query && (
                        <p className="text-slate-500 text-center">No results found.</p>
                    )}
                </div>
            </div>
        </div>
    );
}
