import React, { useState } from 'react';
import { EditorSidebar } from './components/EditorSidebar';
import { TrackerSheet } from './components/TrackerSheet';
import { TrackerConfig, Language, TRANSLATIONS } from './types';
import { X } from 'lucide-react';

const INITIAL_CONFIG: TrackerConfig = {
    title: "早起打卡挑战",
    name: "",
    startDate: "",
    duration: 30,
    challengeDescription: "每天早上7点前起床，喝一杯温水，阅读20分钟。",
    challengeReward: "去吃一顿火锅！",
    theme: 'warm',
    accentColor: 'orange',
    fontFamily: 'serif',
    showQuote: true,
    quoteText: "自律给我自由。",
    showDates: false,
    backgroundImage: '',
    backgroundOpacity: 0.2,
    milestones: {}
};

function App() {
    const [config, setConfig] = useState<TrackerConfig>(INITIAL_CONFIG);
    const [lang, setLang] = useState<Language>('zh');

    // Milestone Modal State
    const [milestoneModal, setMilestoneModal] = useState<{
        isOpen: boolean;
        dayIndex: number | null;
        text: string;
    }>({ isOpen: false, dayIndex: null, text: '' });

    const handlePrint = () => {
        window.print();
    };

    const t = TRANSLATIONS[lang];

    const handleDayClick = (index: number) => {
        setMilestoneModal({
            isOpen: true,
            dayIndex: index,
            text: config.milestones[index] || ''
        });
    };

    const saveMilestone = () => {
        if (milestoneModal.dayIndex !== null) {
            const newMilestones = { ...config.milestones };
            if (milestoneModal.text.trim()) {
                newMilestones[milestoneModal.dayIndex] = milestoneModal.text;
            } else {
                delete newMilestones[milestoneModal.dayIndex];
            }
            setConfig({ ...config, milestones: newMilestones });
        }
        setMilestoneModal({ isOpen: false, dayIndex: null, text: '' });
    };

    return (
        <div className="flex flex-col lg:flex-row h-screen bg-gray-100 overflow-hidden app-wrapper font-sans text-gray-900">

            {/* Editor Sidebar */}
            <EditorSidebar
                config={config}
                onChange={setConfig}
                onPrint={handlePrint}
                lang={lang}
                setLang={setLang}
            />

            {/* Preview Area */}
            <main className="flex-grow overflow-auto p-4 lg:p-12 flex items-center justify-center bg-stone-200 relative print:p-0 print:m-0 print:overflow-visible">

                {/* Helper text for screen view only */}
                <div className="absolute top-4 right-4 text-stone-500 text-sm bg-white/80 px-3 py-1 rounded-full shadow-sm print:hidden pointer-events-none">
                    {t.previewMode}
                </div>

                {/* 
            A4 Container Logic:
            A4 Landscape dimensions: 297mm x 210mm.
            We use CSS Aspect Ratio and scaling to fit it on screen.
            For printing, the @media print CSS in index.html handles the reset.
        */}
                <div className="relative w-full max-w-[1200px] flex items-center justify-center print:static print:block print:w-auto print:h-auto">
                    <div
                        id="print-area"
                        className="bg-white shadow-2xl transition-all duration-300 origin-center print:shadow-none"
                        style={{
                            // Approximate pixel width for screen display quality (297mm * 3.78 px/mm ~= 1122px)
                            width: '1123px', // Exact A4 width at 96dpi
                            height: '794px', // Exact A4 height at 96dpi
                            transform: 'scale(0.8)', // Default visual scale for desktop
                        }}
                    >
                        {/* Responsive scaling wrapper for smaller screens */}
                        <style>{`
                    @media (max-width: 1200px) {
                        #print-area { transform: scale(0.6) !important; }
                    }
                    @media (max-width: 800px) {
                        #print-area { transform: scale(0.4) !important; margin-left: -20%; }
                    }
                     @media print {
                        #print-area { 
                            transform: none !important; 
                            margin: 0 !important;
                            left: 0 !important;
                            top: 0 !important;
                        }
                    }
                `}</style>
                        <TrackerSheet
                            config={config}
                            lang={lang}
                            onDayClick={handleDayClick}
                        />
                    </div>
                </div>
            </main>

            {/* Milestone Modal */}
            {milestoneModal.isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 print:hidden">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                        <div className="px-5 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                            <h3 className="font-bold text-gray-700">
                                {t.addMilestoneTitle}
                            </h3>
                            <button
                                onClick={() => setMilestoneModal({ ...milestoneModal, isOpen: false })}
                                className="text-gray-400 hover:text-gray-600 transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="p-5">
                            <p className="text-sm text-gray-500 mb-2">
                                {lang === 'zh' ? `${t.addMilestoneDesc} ${milestoneModal.dayIndex! + 1} ${t.sheet_days}` : `${t.addMilestoneDesc} ${milestoneModal.dayIndex! + 1}`}
                            </p>
                            <textarea
                                autoFocus
                                value={milestoneModal.text}
                                onChange={(e) => setMilestoneModal({ ...milestoneModal, text: e.target.value })}
                                className="w-full h-24 p-3 bg-stone-50 border border-stone-300 rounded-lg focus:ring-2 focus:ring-orange-200 focus:border-orange-400 outline-none resize-none text-sm text-gray-800 placeholder:text-gray-400"
                                placeholder={t.milestonePlaceholder}
                            />
                        </div>

                        <div className="p-4 bg-gray-50 flex justify-end gap-3">
                            <button
                                onClick={() => setMilestoneModal({ ...milestoneModal, isOpen: false })}
                                className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-200 rounded-lg transition-colors"
                            >
                                {t.cancel}
                            </button>
                            <button
                                onClick={saveMilestone}
                                className="px-4 py-2 text-sm font-medium text-white bg-orange-500 hover:bg-orange-600 rounded-lg shadow-sm transition-colors"
                            >
                                {t.save}
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}

export default App;
