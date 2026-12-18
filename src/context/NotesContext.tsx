import React, {
    createContext,
    useContext,
    useState,
    useEffect
} from "react";

import axios from "axios";

const API_URL = "http://localhost:3000/notes";

export interface Note {
    id: string;
    title: string;
    content: string;
    color: string;
    tags: string[];
    archived: boolean;
    stock: number;
    isPinned: boolean;
    isTrashed: boolean;
    createdAt: string;
    updatedAt: string;
}

interface NotesContextType {
    notes: Note[];
    loading: boolean;
    error: string | null;
    createNote: (note: Partial<Note>) => Promise<void>;
    updateNote: (id: string, updates: Partial<Note>) => Promise<void>;
    deleteNote: (id: string) => Promise<void>;
    toggleArchive: (id: string) => Promise<void>;
    searchNotes: (query: string) => Note[];
    fetchNotes: () => Promise<void>;
}

const NotesContext = createContext<NotesContextType | undefined>(undefined);

export function NotesProvider({ children }: { children: React.ReactNode }) {

    const [notes, setNotes] = useState<Note[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function fetchNotes() {
        try {
            setLoading(true);
            setError(null);

            const response = await axios.get(API_URL);

            setNotes(response.data);

        } catch (err) {
            setError("Failed to fetch notes");
        } finally {
            setLoading(false);
        }
    }

    async function createNote(note: Partial<Note>) {
        try {
            setLoading(true);

            const now = new Date().toISOString();

            const newNote = {
                title: note.title || "",
                content: note.content || "",
                color: note.color || "#ffffff",
                tags: note.tags || [],
                archived: false,
                stock: 0,
                isPinned: false,
                isTrashed: false,
                createdAt: now,
                updatedAt: now
            };

            const response = await axios.post(API_URL, newNote);

            setNotes(prev => [response.data, ...prev]);

        } catch (err) {
            setError("Failed to create note");
            throw err;
        } finally {
            setLoading(false);
        }
    }

    async function updateNote(id: string, updates: Partial<Note>) {
        try {
            setLoading(true);

            const response = await axios.patch(`${API_URL}/${id}`, {
                ...updates,
                updatedAt: new Date().toISOString()
            });

            setNotes(prev =>
                prev.map(note =>
                    note.id === id ? response.data : note
                )
            );

        } catch (err) {
            setError("Failed to update note");
            throw err;
        } finally {
            setLoading(false);
        }
    }

    async function deleteNote(id: string) {
        try {
            setLoading(true);

            await axios.delete(`${API_URL}/${id}`);

            setNotes(prev =>
                prev.filter(note => note.id !== id)
            );

        } catch (err) {
            setError("Failed to delete note");
            throw err;
        } finally {
            setLoading(false);
        }
    }

    async function toggleArchive(id: string) {
        const note = notes.find(item => item.id === id);

        if (!note) return;

        await updateNote(id, {
            archived: !note.archived
        });
    }

    function searchNotes(query: string) {
        return notes.filter(note =>
            note.title.toLowerCase().includes(query.toLowerCase()) ||
            note.content.toLowerCase().includes(query.toLowerCase())
        );
    }

    useEffect(() => {
        fetchNotes();
    }, []);

    return (
        <NotesContext.Provider
            value={{
                notes,
                loading,
                error,
                createNote,
                updateNote,
                deleteNote,
                toggleArchive,
                searchNotes,
                fetchNotes
            }}
        >
            {children}
        </NotesContext.Provider>
    );
}

export function useNotes() {

    const context = useContext(NotesContext);

    if (!context) {
        throw new Error("useNotes must be used inside NotesProvider");
    }

    return context;
}