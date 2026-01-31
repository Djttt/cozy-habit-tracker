import React, { useState, useRef, useCallback } from 'react';
import { EditorSidebar } from './components/EditorSidebar';
import { TrackerSheet } from './components/TrackerSheet';
import { LibraryPanel } from './components/LibraryPanel';
import { SaveTrackerModal } from './components/SaveTrackerModal';
import { TrackerPreviewModal } from './components/TrackerPreviewModal';
import { useLibrary } from './hooks/useLibrary';
import { TrackerConfig, Language, TRANSLATIONS, SavedTracker } from './types';
import { X, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';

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

// Zoom constraints
const MIN_ZOOM = 0.3;
const MAX_ZOOM = 2.0;
const ZOOM_STEP = 0.1;
const DEFAULT_ZOOM = 0.8;

function App() {
    const [config, setConfig] = useState<TrackerConfig>(INITIAL_CONFIG);
    const [lang, setLang] = useState<Language>('zh');
    const [zoomScale, setZoomScale] = useState<number>(DEFAULT_ZOOM);
    const previewRef = useRef<HTMLElement>(null);

    // Library hook
    const {
        library,
        createFolder,
        renameFolder,
        deleteFolder,
        saveTracker,
        deleteTracker,
        getTrackersInFolder,
        getSubfolders,
        getFolderById,
    } = useLibrary();

    // Library UI State
    const [isLibraryOpen, setIsLibraryOpen] = useState(false);
    const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);
    const [previewTracker, setPreviewTracker] = useState<SavedTracker | null>(null);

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

    // Handle wheel zoom on preview area
    const handleWheel = useCallback((e: React.WheelEvent<HTMLElement>) => {
        // Only zoom when Ctrl/Cmd is pressed or on trackpad pinch (which triggers wheel with ctrlKey)
        if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            const delta = e.deltaY > 0 ? -ZOOM_STEP : ZOOM_STEP;
            setZoomScale(prev => Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, prev + delta)));
        }
    }, []);

    // Zoom control functions
    const zoomIn = () => setZoomScale(prev => Math.min(MAX_ZOOM, prev + ZOOM_STEP));
    const zoomOut = () => setZoomScale(prev => Math.max(MIN_ZOOM, prev - ZOOM_STEP));
    const resetZoom = () => setZoomScale(DEFAULT_ZOOM);

    // Library handlers
    const handleOpenLibrary = () => setIsLibraryOpen(true);
    const handleCloseLibrary = () => setIsLibraryOpen(false);
    const handleOpenSaveModal = () => setIsSaveModalOpen(true);
    const handleCloseSaveModal = () => setIsSaveModalOpen(false);

    const handleLoadTracker = (trackerConfig: TrackerConfig) => {
        setConfig(trackerConfig);
        setIsLibraryOpen(false);
        setPreviewTracker(null);
    };

    const handleSaveTracker = (name: string, folderId: string | null) => {
        saveTracker(name, config, folderId);
        setIsSaveModalOpen(false);
    };

    const handlePreviewTracker = (tracker: SavedTracker) => {
        setPreviewTracker(tracker);
    };

    const handleClosePreview = () => {
        setPreviewTracker(null);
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
                onOpenLibrary={handleOpenLibrary}
                onSaveToLibrary={handleOpenSaveModal}
            />

            {/* Preview Area */}
            <main
                ref={previewRef}
                className="flex-grow overflow-auto p-4 lg:p-12 flex items-center justify-center bg-stone-200 relative print:p-0 print:m-0 print:overflow-visible"
                onWheel={handleWheel}
            >

                {/* Zoom Controls */}
                <div className="absolute top-4 left-4 flex items-center gap-2 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-xl shadow-md print:hidden z-10">
                    <button
                        onClick={zoomOut}
                        className="p-1.5 rounded-lg hover:bg-stone-100 text-stone-600 hover:text-stone-800 transition-colors"
                        title={lang === 'zh' ? '缩小 (Ctrl + 滚轮)' : 'Zoom Out (Ctrl + Scroll)'}
                    >
                        <ZoomOut className="w-4 h-4" />
                    </button>
                    <span className="text-sm font-medium text-stone-600 min-w-[3.5rem] text-center">
                        {Math.round(zoomScale * 100)}%
                    </span>
                    <button
                        onClick={zoomIn}
                        className="p-1.5 rounded-lg hover:bg-stone-100 text-stone-600 hover:text-stone-800 transition-colors"
                        title={lang === 'zh' ? '放大 (Ctrl + 滚轮)' : 'Zoom In (Ctrl + Scroll)'}
                    >
                        <ZoomIn className="w-4 h-4" />
                    </button>
                    <div className="w-px h-4 bg-stone-300 mx-1" />
                    <button
                        onClick={resetZoom}
                        className="p-1.5 rounded-lg hover:bg-stone-100 text-stone-600 hover:text-stone-800 transition-colors"
                        title={lang === 'zh' ? '重置缩放' : 'Reset Zoom'}
                    >
                        <RotateCcw className="w-4 h-4" />
                    </button>
                </div>

                {/* Helper text for screen view only */}
                <div className="absolute top-4 right-4 text-stone-500 text-sm bg-white/80 px-3 py-1 rounded-full shadow-sm print:hidden pointer-events-none">
                    {t.previewMode}
                </div>

                {/* Zoom hint */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-stone-400 text-xs bg-white/70 px-3 py-1.5 rounded-full shadow-sm print:hidden pointer-events-none">
                    {lang === 'zh' ? '按住 Ctrl/⌘ + 滚轮缩放' : 'Hold Ctrl/⌘ + Scroll to zoom'}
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
                        className="bg-white shadow-2xl transition-transform duration-150 ease-out origin-center print:shadow-none"
                        style={{
                            // Approximate pixel width for screen display quality (297mm * 3.78 px/mm ~= 1122px)
                            width: '1123px', // Exact A4 width at 96dpi
                            height: '794px', // Exact A4 height at 96dpi
                            transform: `scale(${zoomScale})`, // Use zoomScale state for dynamic scaling
                        }}
                    >
                        {/* Print-specific styles */}
                        <style>{`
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

            {/* Library Panel */}
            {isLibraryOpen && (
                <LibraryPanel
                    lang={lang}
                    trackers={library.trackers}
                    folders={library.folders}
                    onLoadTracker={handleLoadTracker}
                    onPreviewTracker={handlePreviewTracker}
                    onDeleteTracker={deleteTracker}
                    onDeleteFolder={deleteFolder}
                    onRenameFolder={renameFolder}
                    onCreateFolder={createFolder}
                    onClose={handleCloseLibrary}
                    getTrackersInFolder={getTrackersInFolder}
                    getSubfolders={getSubfolders}
                    getFolderById={getFolderById}
                />
            )}

            {/* Save to Library Modal */}
            {isSaveModalOpen && (
                <SaveTrackerModal
                    lang={lang}
                    folders={library.folders}
                    defaultName={config.title}
                    onSave={handleSaveTracker}
                    onClose={handleCloseSaveModal}
                    onCreateFolder={createFolder}
                />
            )}

            {/* Tracker Preview Modal */}
            {previewTracker && (
                <TrackerPreviewModal
                    lang={lang}
                    tracker={previewTracker}
                    onLoad={handleLoadTracker}
                    onClose={handleClosePreview}
                />
            )}

        </div>
    );
}

export default App;
