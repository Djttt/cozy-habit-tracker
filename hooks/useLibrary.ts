import { useState, useEffect, useCallback, useRef } from 'react';
import { LibraryState, SavedTracker, Folder, TrackerConfig } from '../types';

const STORAGE_KEY = 'cozy-habit-tracker-library';

// Type declaration for Electron API
declare global {
    interface Window {
        electronAPI?: {
            isElectron: boolean;
            library: {
                getPath: () => Promise<string>;
                read: () => Promise<LibraryState>;
                write: (data: LibraryState) => Promise<{ success: boolean; error?: string }>;
            };
        };
    }
}

// Check if running in Electron
const isElectron = () => {
    return typeof window !== 'undefined' && window.electronAPI?.isElectron === true;
};

// Generate unique ID
const generateId = () => `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;

// Default folder colors
const FOLDER_COLORS = [
    '#f97316', // orange
    '#22c55e', // green
    '#3b82f6', // blue
    '#ec4899', // pink
    '#a855f7', // purple
    '#eab308', // yellow
    '#14b8a6', // teal
    '#6366f1', // indigo
];

export function useLibrary() {
    const [library, setLibrary] = useState<LibraryState>({ trackers: [], folders: [] });
    const [isLoaded, setIsLoaded] = useState(false);
    const [storagePath, setStoragePath] = useState<string | null>(null);
    const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null);

    // Load library on mount
    useEffect(() => {
        const loadLibrary = async () => {
            try {
                if (isElectron() && window.electronAPI?.library) {
                    // Load from file system in Electron
                    const data = await window.electronAPI.library.read();
                    setLibrary(data);

                    // Get storage path for display
                    const path = await window.electronAPI.library.getPath();
                    setStoragePath(path);
                    console.log('Library loaded from file:', path);
                } else {
                    // Fallback to localStorage in browser
                    const stored = localStorage.getItem(STORAGE_KEY);
                    if (stored) {
                        const parsed = JSON.parse(stored) as LibraryState;
                        setLibrary(parsed);
                    }
                    console.log('Library loaded from localStorage');
                }
            } catch (error) {
                console.error('Failed to load library:', error);
            }
            setIsLoaded(true);
        };

        loadLibrary();
    }, []);

    // Save library whenever it changes (debounced)
    useEffect(() => {
        if (!isLoaded) return;

        // Clear any pending save
        if (saveTimeoutRef.current) {
            clearTimeout(saveTimeoutRef.current);
        }

        // Debounce saves by 500ms
        saveTimeoutRef.current = setTimeout(async () => {
            try {
                if (isElectron() && window.electronAPI?.library) {
                    // Save to file system in Electron
                    const result = await window.electronAPI.library.write(library);
                    if (!result.success) {
                        console.error('Failed to save library to file:', result.error);
                    }
                } else {
                    // Fallback to localStorage in browser
                    localStorage.setItem(STORAGE_KEY, JSON.stringify(library));
                }
            } catch (error) {
                console.error('Failed to save library:', error);
            }
        }, 500);

        return () => {
            if (saveTimeoutRef.current) {
                clearTimeout(saveTimeoutRef.current);
            }
        };
    }, [library, isLoaded]);

    // Create a new folder
    const createFolder = useCallback((name: string, parentId: string | null = null): Folder => {
        const folder: Folder = {
            id: generateId(),
            name,
            parentId,
            color: FOLDER_COLORS[library.folders.length % FOLDER_COLORS.length],
            createdAt: Date.now(),
        };
        setLibrary(prev => ({
            ...prev,
            folders: [...prev.folders, folder],
        }));
        return folder;
    }, [library.folders.length]);

    // Rename a folder
    const renameFolder = useCallback((folderId: string, newName: string) => {
        setLibrary(prev => ({
            ...prev,
            folders: prev.folders.map(f =>
                f.id === folderId ? { ...f, name: newName } : f
            ),
        }));
    }, []);

    // Delete a folder and all its contents
    const deleteFolder = useCallback((folderId: string) => {
        setLibrary(prev => {
            // Get all child folder IDs recursively
            const getChildFolderIds = (parentId: string): string[] => {
                const children = prev.folders.filter(f => f.parentId === parentId);
                return children.flatMap(c => [c.id, ...getChildFolderIds(c.id)]);
            };

            const folderIdsToDelete = [folderId, ...getChildFolderIds(folderId)];

            return {
                folders: prev.folders.filter(f => !folderIdsToDelete.includes(f.id)),
                trackers: prev.trackers.filter(t => !folderIdsToDelete.includes(t.folderId || '')),
            };
        });
    }, []);

    // Save a tracker to the library
    const saveTracker = useCallback((
        name: string,
        config: TrackerConfig,
        folderId: string | null = null,
        existingId?: string
    ): SavedTracker => {
        const now = Date.now();

        if (existingId) {
            // Update existing tracker
            const updated: SavedTracker = {
                id: existingId,
                name,
                config,
                folderId,
                createdAt: library.trackers.find(t => t.id === existingId)?.createdAt || now,
                updatedAt: now,
            };
            setLibrary(prev => ({
                ...prev,
                trackers: prev.trackers.map(t => t.id === existingId ? updated : t),
            }));
            return updated;
        } else {
            // Create new tracker
            const tracker: SavedTracker = {
                id: generateId(),
                name,
                config,
                folderId,
                createdAt: now,
                updatedAt: now,
            };
            setLibrary(prev => ({
                ...prev,
                trackers: [...prev.trackers, tracker],
            }));
            return tracker;
        }
    }, [library.trackers]);

    // Delete a tracker
    const deleteTracker = useCallback((trackerId: string) => {
        setLibrary(prev => ({
            ...prev,
            trackers: prev.trackers.filter(t => t.id !== trackerId),
        }));
    }, []);

    // Move a tracker to a different folder
    const moveTracker = useCallback((trackerId: string, newFolderId: string | null) => {
        setLibrary(prev => ({
            ...prev,
            trackers: prev.trackers.map(t =>
                t.id === trackerId ? { ...t, folderId: newFolderId, updatedAt: Date.now() } : t
            ),
        }));
    }, []);

    // Get trackers in a specific folder
    const getTrackersInFolder = useCallback((folderId: string | null): SavedTracker[] => {
        return library.trackers
            .filter(t => t.folderId === folderId)
            .sort((a, b) => b.updatedAt - a.updatedAt);
    }, [library.trackers]);

    // Get subfolders of a folder
    const getSubfolders = useCallback((parentId: string | null): Folder[] => {
        return library.folders
            .filter(f => f.parentId === parentId)
            .sort((a, b) => a.name.localeCompare(b.name));
    }, [library.folders]);

    // Get folder by ID
    const getFolderById = useCallback((folderId: string): Folder | undefined => {
        return library.folders.find(f => f.id === folderId);
    }, [library.folders]);

    // Get tracker by ID
    const getTrackerById = useCallback((trackerId: string): SavedTracker | undefined => {
        return library.trackers.find(t => t.id === trackerId);
    }, [library.trackers]);

    return {
        library,
        isLoaded,
        storagePath, // New: path to the library file (null if using localStorage)
        createFolder,
        renameFolder,
        deleteFolder,
        saveTracker,
        deleteTracker,
        moveTracker,
        getTrackersInFolder,
        getSubfolders,
        getFolderById,
        getTrackerById,
    };
}
