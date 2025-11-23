import React, { useState } from 'react';
import { generateReport } from '../api';
import { FileText, Copy, Check, RefreshCw } from 'lucide-react';

export default function ReportGenerator({ transcript }) {
    const [report, setReport] = useState(null);
    const [loading, setLoading] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleGenerate = async () => {
        if (!transcript) return;
        setLoading(true);
        try {
            const res = await generateReport(transcript);
            setReport(res);
        } catch (error) {
            console.error("Report generation failed", error);
        } finally {
            setLoading(false);
        }
    };

    const handleCopy = () => {
        if (!report) return;
        const text = `
Patient Age: ${report.patient_age}
Patient Gender: ${report.patient_gender}
Chief Complaint: ${report.chief_complaint}
Vitals:
  BP: ${report.vitals.bp}
  HR: ${report.vitals.hr}
  O2: ${report.vitals.o2}
Interventions:
${report.interventions.map(i => `  - ${i}`).join('\n')}

Narrative:
${report.narrative}
    `.trim();

        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="bg-slate-800 p-6 rounded-lg shadow-lg h-full flex flex-col">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-slate-300 flex items-center gap-2">
                    <FileText size={20} /> Report Automation
                </h2>
                <button
                    onClick={handleGenerate}
                    disabled={loading || !transcript}
                    className="bg-respondr-blue hover:bg-blue-600 text-white px-4 py-2 rounded-lg disabled:opacity-50 flex items-center gap-2 text-sm"
                >
                    {loading ? <RefreshCw className="animate-spin" size={16} /> : <RefreshCw size={16} />}
                    {report ? 'Regenerate' : 'Generate Report'}
                </button>
            </div>

            {report ? (
                <div className="flex-1 overflow-y-auto space-y-4 bg-slate-900/50 p-4 rounded border border-slate-700">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs text-slate-500 uppercase">Age</label>
                            <input className="w-full bg-transparent border-b border-slate-700 text-slate-200 focus:border-respondr-blue outline-none" defaultValue={report.patient_age} />
                        </div>
                        <div>
                            <label className="block text-xs text-slate-500 uppercase">Gender</label>
                            <input className="w-full bg-transparent border-b border-slate-700 text-slate-200 focus:border-respondr-blue outline-none" defaultValue={report.patient_gender} />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs text-slate-500 uppercase">Chief Complaint</label>
                        <input className="w-full bg-transparent border-b border-slate-700 text-slate-200 focus:border-respondr-blue outline-none" defaultValue={report.chief_complaint} />
                    </div>

                    <div>
                        <label className="block text-xs text-slate-500 uppercase mb-1">Vitals</label>
                        <div className="grid grid-cols-3 gap-2">
                            <input placeholder="BP" className="bg-slate-800 p-2 rounded text-sm text-slate-300" defaultValue={report.vitals.bp} />
                            <input placeholder="HR" className="bg-slate-800 p-2 rounded text-sm text-slate-300" defaultValue={report.vitals.hr} />
                            <input placeholder="O2" className="bg-slate-800 p-2 rounded text-sm text-slate-300" defaultValue={report.vitals.o2} />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs text-slate-500 uppercase mb-1">Interventions</label>
                        <ul className="list-disc list-inside text-slate-300 text-sm">
                            {report.interventions.map((item, i) => <li key={i}>{item}</li>)}
                            {report.interventions.length === 0 && <li className="text-slate-600 italic">No interventions detected</li>}
                        </ul>
                    </div>

                    <div>
                        <label className="block text-xs text-slate-500 uppercase mb-1">Narrative</label>
                        <textarea className="w-full bg-slate-800 p-2 rounded text-sm text-slate-300 h-32" defaultValue={report.narrative} />
                    </div>

                    <button
                        onClick={handleCopy}
                        className="w-full bg-slate-700 hover:bg-slate-600 text-white py-3 rounded flex items-center justify-center gap-2 transition-colors"
                    >
                        {copied ? <Check size={18} className="text-green-400" /> : <Copy size={18} />}
                        {copied ? 'Copied to Clipboard!' : 'Copy for ESO'}
                    </button>
                </div>
            ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-slate-500">
                    <FileText size={48} className="mb-4 opacity-20" />
                    <p>No report generated yet.</p>
                    <p className="text-sm">Start "Tuning In" to capture data.</p>
                </div>
            )}
        </div>
    );
}
