import React, { useState } from 'react';
import { Language, LIBRARY_TRANSLATIONS, TrackerConfig, SavedTracker, Folder } from '../types';
import { X, FolderPlus, Folder as FolderIcon, ArrowLeft, MoreVertical, Trash2, Edit3, FileText, Eye } from 'lucide-react';

interface LibraryPanelProps {
    lang: Language;
    trackers: SavedTracker[];
    folders: Folder[];
    onLoadTracker: (config: TrackerConfig) => void;
    onPreviewTracker: (tracker: SavedTracker) => void;
    onDeleteTracker: (trackerId: string) => void;
    onDeleteFolder: (folderId: string) => void;
    onRenameFolder: (folderId: string, newName: string) => void;
    onCreateFolder: (name: string, parentId: string | null) => void;
    onClose: () => void;
    getTrackersInFolder: (folderId: string | null) => SavedTracker[];
    getSubfolders: (parentId: string | null) => Folder[];
    getFolderById: (folderId: string) => Folder | undefined;
}

export function LibraryPanel({
    lang,
    trackers,
    folders,
    onLoadTracker,
    onPreviewTracker,
    onDeleteTracker,
    onDeleteFolder,
    onRenameFolder,
    onCreateFolder,
    onClose,
    getTrackersInFolder,
    getSubfolders,
    getFolderById,
}: LibraryPanelProps) {
    const t = LIBRARY_TRANSLATIONS[lang];

    // Current folder navigation
    const [currentFolderId, setCurrentFolderId] = useState<string | null>(null);

    // New folder modal state
    const [isNewFolderOpen, setIsNewFolderOpen] = useState(false);
    const [newFolderName, setNewFolderName] = useState('');

    // Rename folder modal state
    const [renamingFolder, setRenamingFolder] = useState<Folder | null>(null);
    const [renameText, setRenameText] = useState('');

    // Context menu state
    const [contextMenu, setContextMenu] = useState<{ type: 'folder' | 'tracker'; id: string; x: number; y: number } | null>(null);

    // Delete confirmation
    const [deleteConfirm, setDeleteConfirm] = useState<{ type: 'folder' | 'tracker'; id: string } | null>(null);

    const currentTrackers = getTrackersInFolder(currentFolderId);
    const currentSubfolders = getSubfolders(currentFolderId);
    const currentFolder = currentFolderId ? getFolderById(currentFolderId) : null;

    const handleGoBack = () => {
        if (currentFolder?.parentId !== undefined) {
            setCurrentFolderId(currentFolder.parentId);
        } else {
            setCurrentFolderId(null);
        }
    };

    const handleCreateFolder = () => {
        if (newFolderName.trim()) {
            onCreateFolder(newFolderName.trim(), currentFolderId);
            setNewFolderName('');
            setIsNewFolderOpen(false);
        }
    };

    const handleRenameFolder = () => {
        if (renamingFolder && renameText.trim()) {
            onRenameFolder(renamingFolder.id, renameText.trim());
            setRenamingFolder(null);
            setRenameText('');
        }
    };

    const handleContextAction = (action: string) => {
        if (!contextMenu) return;

        if (action === 'delete') {
            setDeleteConfirm({ type: contextMenu.type, id: contextMenu.id });
        } else if (action === 'rename' && contextMenu.type === 'folder') {
            const folder = getFolderById(contextMenu.id);
            if (folder) {
                setRenamingFolder(folder);
                setRenameText(folder.name);
            }
        }
        setContextMenu(null);
    };

    const handleConfirmDelete = () => {
        if (!deleteConfirm) return;

        if (deleteConfirm.type === 'folder') {
            onDeleteFolder(deleteConfirm.id);
        } else {
            onDeleteTracker(deleteConfirm.id);
        }
        setDeleteConfirm(null);
    };

    const formatDate = (timestamp: number) => {
        const date = new Date(timestamp);
        return date.toLocaleDateString(lang === 'zh' ? 'zh-CN' : 'en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    return (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 print:hidden">
            <div
                className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[85vh] flex flex-col overflow-hidden"
                onClick={() => setContextMenu(null)}
            >
                {/* Header */}
                <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gradient-to-r from-orange-50 to-amber-50">
                    <div className="flex items-center gap-3">
                        {currentFolderId && (
                            <button
                                onClick={handleGoBack}
                                className="p-2 rounded-lg hover:bg-white/70 text-gray-600 transition-colors"
                                title={t.back}
                            >
                                <ArrowLeft className="w-5 h-5" />
                            </button>
                        )}
                        <div>
                            <h2 className="text-xl font-bold text-gray-800">
                                {currentFolder ? currentFolder.name : t.library}
                            </h2>
                            <p className="text-sm text-gray-500">
                                {currentFolder ? t.allTrackers : t.libraryDesc}
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-lg hover:bg-white/70 text-gray-500 transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Toolbar */}
                <div className="px-6 py-3 border-b border-gray-100 flex items-center gap-2">
                    <button
                        onClick={() => setIsNewFolderOpen(true)}
                        className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        <FolderPlus className="w-4 h-4" />
                        {t.newFolder}
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-auto p-6">
                    {/* Folders */}
                    {currentSubfolders.length > 0 && (
                        <div className="mb-6">
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                                {currentSubfolders.map(folder => (
                                    <div
                                        key={folder.id}
                                        className="relative group"
                                    >
                                        <button
                                            onClick={() => setCurrentFolderId(folder.id)}
                                            className="w-full p-4 rounded-xl border-2 border-gray-100 hover:border-gray-200 hover:bg-gray-50 transition-all text-left"
                                        >
                                            <div className="flex items-center gap-3">
                                                <div
                                                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                                                    style={{ backgroundColor: folder.color + '20' }}
                                                >
                                                    <FolderIcon className="w-5 h-5" style={{ color: folder.color }} />
                                                </div>
                                                <span className="font-medium text-gray-700 truncate">{folder.name}</span>
                                            </div>
                                        </button>
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setContextMenu({
                                                    type: 'folder',
                                                    id: folder.id,
                                                    x: e.clientX,
                                                    y: e.clientY,
                                                });
                                            }}
                                            className="absolute top-2 right-2 p-1.5 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-gray-200 transition-all"
                                        >
                                            <MoreVertical className="w-4 h-4 text-gray-500" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Trackers */}
                    {currentTrackers.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                            {currentTrackers.map(tracker => (
                                <div
                                    key={tracker.id}
                                    className="relative group p-4 rounded-xl border-2 border-gray-100 hover:border-orange-200 hover:shadow-md transition-all bg-white"
                                >
                                    <div className="flex items-start gap-3 mb-3">
                                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-orange-100 to-amber-100 flex items-center justify-center flex-shrink-0">
                                            <FileText className="w-6 h-6 text-orange-500" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h3 className="font-semibold text-gray-800 truncate">{tracker.name}</h3>
                                            <p className="text-xs text-gray-400 mt-0.5">
                                                {t.lastModified}: {formatDate(tracker.updatedAt)}
                                            </p>
                                        </div>
                                    </div>

                                    <p className="text-sm text-gray-500 mb-3 line-clamp-2">
                                        {tracker.config.title} • {tracker.config.duration}{lang === 'zh' ? '天' : ' days'}
                                    </p>

                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => onPreviewTracker(tracker)}
                                            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 text-sm font-medium text-orange-600 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors"
                                        >
                                            <Eye className="w-4 h-4" />
                                            {lang === 'zh' ? '预览' : 'Preview'}
                                        </button>
                                        <button
                                            onClick={() => onLoadTracker(tracker.config)}
                                            className="flex-1 px-3 py-2 text-sm font-medium text-white bg-orange-500 hover:bg-orange-600 rounded-lg transition-colors"
                                        >
                                            {t.loadTracker}
                                        </button>
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setContextMenu({
                                                    type: 'tracker',
                                                    id: tracker.id,
                                                    x: e.clientX,
                                                    y: e.clientY,
                                                });
                                            }}
                                            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                                        >
                                            <MoreVertical className="w-4 h-4 text-gray-500" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : currentSubfolders.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-16 text-center">
                            <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                                <FileText className="w-10 h-10 text-gray-300" />
                            </div>
                            <h3 className="text-lg font-medium text-gray-600 mb-1">
                                {currentFolderId ? t.emptyFolder : t.noTrackers}
                            </h3>
                            <p className="text-sm text-gray-400">
                                {currentFolderId ? '' : t.noTrackersHint}
                            </p>
                        </div>
                    ) : null}
                </div>
            </div>

            {/* Context Menu */}
            {contextMenu && (
                <div
                    className="fixed bg-white rounded-xl shadow-xl border border-gray-100 py-2 min-w-[140px] z-[60]"
                    style={{ left: contextMenu.x, top: contextMenu.y }}
                    onClick={(e) => e.stopPropagation()}
                >
                    {contextMenu.type === 'folder' && (
                        <button
                            onClick={() => handleContextAction('rename')}
                            className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                        >
                            <Edit3 className="w-4 h-4" />
                            {t.renameFolder}
                        </button>
                    )}
                    <button
                        onClick={() => handleContextAction('delete')}
                        className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                    >
                        <Trash2 className="w-4 h-4" />
                        {contextMenu.type === 'folder' ? t.deleteFolder : t.deleteTracker}
                    </button>
                </div>
            )}

            {/* New Folder Modal */}
            {isNewFolderOpen && (
                <div className="fixed inset-0 z-[60] bg-black/40 flex items-center justify-center p-4">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm overflow-hidden">
                        <div className="px-5 py-4 border-b border-gray-100 bg-gray-50">
                            <h3 className="font-bold text-gray-700">{t.newFolder}</h3>
                        </div>
                        <div className="p-5">
                            <label className="block text-sm font-medium text-gray-600 mb-2">
                                {t.folderName}
                            </label>
                            <input
                                type="text"
                                value={newFolderName}
                                onChange={(e) => setNewFolderName(e.target.value)}
                                placeholder={t.folderNamePlaceholder}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-200 focus:border-orange-400 outline-none"
                                autoFocus
                                onKeyDown={(e) => e.key === 'Enter' && handleCreateFolder()}
                            />
                        </div>
                        <div className="px-5 py-4 bg-gray-50 flex justify-end gap-3">
                            <button
                                onClick={() => {
                                    setIsNewFolderOpen(false);
                                    setNewFolderName('');
                                }}
                                className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-200 rounded-lg transition-colors"
                            >
                                {t.cancel}
                            </button>
                            <button
                                onClick={handleCreateFolder}
                                disabled={!newFolderName.trim()}
                                className="px-4 py-2 text-sm font-medium text-white bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 rounded-lg transition-colors"
                            >
                                {t.save}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Rename Folder Modal */}
            {renamingFolder && (
                <div className="fixed inset-0 z-[60] bg-black/40 flex items-center justify-center p-4">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm overflow-hidden">
                        <div className="px-5 py-4 border-b border-gray-100 bg-gray-50">
                            <h3 className="font-bold text-gray-700">{t.renameFolder}</h3>
                        </div>
                        <div className="p-5">
                            <label className="block text-sm font-medium text-gray-600 mb-2">
                                {t.folderName}
                            </label>
                            <input
                                type="text"
                                value={renameText}
                                onChange={(e) => setRenameText(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-200 focus:border-orange-400 outline-none"
                                autoFocus
                                onKeyDown={(e) => e.key === 'Enter' && handleRenameFolder()}
                            />
                        </div>
                        <div className="px-5 py-4 bg-gray-50 flex justify-end gap-3">
                            <button
                                onClick={() => {
                                    setRenamingFolder(null);
                                    setRenameText('');
                                }}
                                className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-200 rounded-lg transition-colors"
                            >
                                {t.cancel}
                            </button>
                            <button
                                onClick={handleRenameFolder}
                                disabled={!renameText.trim()}
                                className="px-4 py-2 text-sm font-medium text-white bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 rounded-lg transition-colors"
                            >
                                {t.save}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {deleteConfirm && (
                <div className="fixed inset-0 z-[60] bg-black/40 flex items-center justify-center p-4">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm overflow-hidden">
                        <div className="px-5 py-4 border-b border-gray-100 bg-red-50">
                            <h3 className="font-bold text-red-700">
                                {deleteConfirm.type === 'folder' ? t.deleteFolder : t.deleteTracker}
                            </h3>
                        </div>
                        <div className="p-5">
                            <p className="text-gray-600">
                                {deleteConfirm.type === 'folder' ? t.confirmDeleteFolder : t.confirmDelete}
                            </p>
                        </div>
                        <div className="px-5 py-4 bg-gray-50 flex justify-end gap-3">
                            <button
                                onClick={() => setDeleteConfirm(null)}
                                className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-200 rounded-lg transition-colors"
                            >
                                {t.cancel}
                            </button>
                            <button
                                onClick={handleConfirmDelete}
                                className="px-4 py-2 text-sm font-medium text-white bg-red-500 hover:bg-red-600 rounded-lg transition-colors"
                            >
                                {lang === 'zh' ? '确认删除' : 'Delete'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
