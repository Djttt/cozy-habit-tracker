import React, { useRef } from 'react';
import { Language, LIBRARY_TRANSLATIONS, TrackerConfig, SavedTracker } from '../types';
import { TrackerSheet } from './TrackerSheet';
import { X, Download, Printer, Edit } from 'lucide-react';

interface TrackerPreviewModalProps {
    lang: Language;
    tracker: SavedTracker;
    onLoad: (config: TrackerConfig) => void;
    onClose: () => void;
}

export function TrackerPreviewModal({
    lang,
    tracker,
    onLoad,
    onClose,
}: TrackerPreviewModalProps) {
    const t = LIBRARY_TRANSLATIONS[lang];
    const printRef = useRef<HTMLDivElement>(null);

    const handlePrint = () => {
        // Create a new window for printing
        const printWindow = window.open('', '_blank');
        if (!printWindow) {
            alert(lang === 'zh' ? '无法打开打印窗口，请检查弹窗拦截设置' : 'Could not open print window. Please check popup settings.');
            return;
        }

        // Get the print content
        const printContent = printRef.current?.innerHTML || '';

        // Write the print document
        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>${tracker.name}</title>
                <link href="https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;600;700&family=Ma+Shan+Zheng&display=swap" rel="stylesheet">
                <script src="https://cdn.tailwindcss.com"></script>
                <style>
                    @page {
                        size: A4 landscape;
                        margin: 0;
                    }
                    body {
                        margin: 0;
                        padding: 0;
                    }
                    .font-serif { font-family: 'Noto Serif SC', serif; }
                    .font-hand { font-family: 'Ma Shan Zheng', cursive; }
                </style>
            </head>
            <body>
                ${printContent}
                <script>
                    window.onload = function() {
                        setTimeout(function() {
                            window.print();
                            window.close();
                        }, 500);
                    };
                </script>
            </body>
            </html>
        `);
        printWindow.document.close();
    };

    const handleExportPDF = () => {
        // Use the print dialog with "Save as PDF" option
        // This is the most reliable cross-platform way
        handlePrint();
    };

    const handleLoadToEditor = () => {
        onLoad(tracker.config);
        onClose();
    };

    return (
        <div className="fixed inset-0 z-[55] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 print:hidden">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl max-h-[95vh] flex flex-col overflow-hidden">
                {/* Header */}
                <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gradient-to-r from-orange-50 to-amber-50 flex-shrink-0">
                    <div>
                        <h2 className="text-xl font-bold text-gray-800">{tracker.name}</h2>
                        <p className="text-sm text-gray-500">
                            {tracker.config.title} • {tracker.config.duration}{lang === 'zh' ? '天' : ' days'}
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-lg hover:bg-white/70 text-gray-500 transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Preview Content */}
                <div className="flex-1 overflow-auto p-6 bg-stone-200 flex items-center justify-center">
                    <div
                        ref={printRef}
                        className="bg-white shadow-xl"
                        style={{
                            width: '1123px',
                            height: '794px',
                            transform: 'scale(0.65)',
                            transformOrigin: 'center center',
                        }}
                    >
                        <TrackerSheet
                            config={tracker.config}
                            lang={lang}
                        />
                    </div>
                </div>

                {/* Action Bar */}
                <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between bg-gray-50 flex-shrink-0">
                    <button
                        onClick={handleLoadToEditor}
                        className="flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-orange-600 bg-orange-100 hover:bg-orange-200 rounded-lg transition-colors"
                    >
                        <Edit className="w-4 h-4" />
                        {t.editTracker}
                    </button>

                    <div className="flex items-center gap-3">
                        <button
                            onClick={handleExportPDF}
                            className="flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 rounded-lg transition-colors"
                        >
                            <Download className="w-4 h-4" />
                            {t.exportPdf}
                        </button>
                        <button
                            onClick={handlePrint}
                            className="flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-orange-500 hover:bg-orange-600 rounded-lg shadow-sm transition-colors"
                        >
                            <Printer className="w-4 h-4" />
                            {t.print}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
