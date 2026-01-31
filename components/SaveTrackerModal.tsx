import React, { useState } from 'react';
import { Language, LIBRARY_TRANSLATIONS, Folder } from '../types';
import { X, FolderPlus, Folder as FolderIcon } from 'lucide-react';

interface SaveTrackerModalProps {
    lang: Language;
    folders: Folder[];
    defaultName?: string;
    onSave: (name: string, folderId: string | null) => void;
    onClose: () => void;
    onCreateFolder: (name: string, parentId: string | null) => Folder;
}

export function SaveTrackerModal({
    lang,
    folders,
    defaultName = '',
    onSave,
    onClose,
    onCreateFolder,
}: SaveTrackerModalProps) {
    const t = LIBRARY_TRANSLATIONS[lang];

    const [trackerName, setTrackerName] = useState(defaultName);
    const [selectedFolderId, setSelectedFolderId] = useState<string | null>(null);
    const [isCreatingFolder, setIsCreatingFolder] = useState(false);
    const [newFolderName, setNewFolderName] = useState('');
    const [showSuccess, setShowSuccess] = useState(false);

    const handleSave = () => {
        if (trackerName.trim()) {
            onSave(trackerName.trim(), selectedFolderId);
            setShowSuccess(true);
            setTimeout(() => {
                onClose();
            }, 1000);
        }
    };

    const handleCreateFolder = () => {
        if (newFolderName.trim()) {
            const folder = onCreateFolder(newFolderName.trim(), null);
            setSelectedFolderId(folder.id);
            setNewFolderName('');
            setIsCreatingFolder(false);
        }
    };

    // Get root-level folders only for simplicity
    const rootFolders = folders.filter(f => f.parentId === null);

    if (showSuccess) {
        return (
            <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 print:hidden">
                <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm p-8 text-center animate-in fade-in zoom-in-95 duration-200">
                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800">{t.savedSuccess}</h3>
                </div>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 print:hidden">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                {/* Header */}
                <div className="px-5 py-4 border-b border-gray-100 flex justify-between items-center bg-gradient-to-r from-orange-50 to-amber-50">
                    <h3 className="font-bold text-gray-700">{t.saveToLibrary}</h3>
                    <button
                        onClick={onClose}
                        className="p-1.5 rounded-lg hover:bg-white/70 text-gray-400 transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-5 space-y-4">
                    {/* Tracker Name */}
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-2">
                            {t.trackerName}
                        </label>
                        <input
                            type="text"
                            value={trackerName}
                            onChange={(e) => setTrackerName(e.target.value)}
                            placeholder={t.trackerNamePlaceholder}
                            className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-200 focus:border-orange-400 outline-none text-gray-800"
                            autoFocus
                        />
                    </div>

                    {/* Folder Selection */}
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-2">
                            {t.selectFolder}
                        </label>
                        <div className="space-y-2">
                            {/* Root option */}
                            <button
                                onClick={() => setSelectedFolderId(null)}
                                className={`w-full p-3 rounded-lg border-2 text-left flex items-center gap-3 transition-colors ${selectedFolderId === null
                                        ? 'border-orange-400 bg-orange-50'
                                        : 'border-gray-200 hover:border-gray-300'
                                    }`}
                            >
                                <div className="w-8 h-8 rounded bg-gray-100 flex items-center justify-center">
                                    <FolderIcon className="w-4 h-4 text-gray-400" />
                                </div>
                                <span className="text-gray-700">{t.rootFolder}</span>
                            </button>

                            {/* Folder list */}
                            {rootFolders.map(folder => (
                                <button
                                    key={folder.id}
                                    onClick={() => setSelectedFolderId(folder.id)}
                                    className={`w-full p-3 rounded-lg border-2 text-left flex items-center gap-3 transition-colors ${selectedFolderId === folder.id
                                            ? 'border-orange-400 bg-orange-50'
                                            : 'border-gray-200 hover:border-gray-300'
                                        }`}
                                >
                                    <div
                                        className="w-8 h-8 rounded flex items-center justify-center"
                                        style={{ backgroundColor: folder.color + '20' }}
                                    >
                                        <FolderIcon className="w-4 h-4" style={{ color: folder.color }} />
                                    </div>
                                    <span className="text-gray-700">{folder.name}</span>
                                </button>
                            ))}

                            {/* Create new folder button */}
                            {!isCreatingFolder ? (
                                <button
                                    onClick={() => setIsCreatingFolder(true)}
                                    className="w-full p-3 rounded-lg border-2 border-dashed border-gray-300 text-left flex items-center gap-3 text-gray-500 hover:border-gray-400 hover:text-gray-600 transition-colors"
                                >
                                    <div className="w-8 h-8 rounded bg-gray-50 flex items-center justify-center">
                                        <FolderPlus className="w-4 h-4" />
                                    </div>
                                    <span>{t.newFolder}</span>
                                </button>
                            ) : (
                                <div className="p-3 rounded-lg border-2 border-orange-300 bg-orange-50">
                                    <div className="flex items-center gap-2">
                                        <input
                                            type="text"
                                            value={newFolderName}
                                            onChange={(e) => setNewFolderName(e.target.value)}
                                            placeholder={t.folderNamePlaceholder}
                                            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-200 focus:border-orange-400 outline-none text-sm"
                                            autoFocus
                                            onKeyDown={(e) => e.key === 'Enter' && handleCreateFolder()}
                                        />
                                        <button
                                            onClick={handleCreateFolder}
                                            disabled={!newFolderName.trim()}
                                            className="px-3 py-2 text-sm font-medium text-white bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 rounded-lg transition-colors"
                                        >
                                            {lang === 'zh' ? '创建' : 'Create'}
                                        </button>
                                        <button
                                            onClick={() => {
                                                setIsCreatingFolder(false);
                                                setNewFolderName('');
                                            }}
                                            className="px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-200 rounded-lg transition-colors"
                                        >
                                            {t.cancel}
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="px-5 py-4 bg-gray-50 flex justify-end gap-3">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-200 rounded-lg transition-colors"
                    >
                        {t.cancel}
                    </button>
                    <button
                        onClick={handleSave}
                        disabled={!trackerName.trim()}
                        className="px-6 py-2 text-sm font-medium text-white bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 rounded-lg shadow-sm transition-colors"
                    >
                        {t.save}
                    </button>
                </div>
            </div>
        </div>
    );
}
