
import React, { useState } from "react";

import NoteForm from "./NoteForm";
import NoteList from "./NoteList";
import Trash from "./Trash";

import { useNotes } from "./context/NotesContext";

import "./component.css";

function App() {

    const {
        notes,
        loading,
        error,
        createNote,
        updateNote,
        deleteNote,
        toggleArchive,
        searchNotes
    } = useNotes();

    const [editNote, setEditNote] = useState(null);
    const [activeTab, setActiveTab] = useState("notes");
    const [darkMode, setDarkMode] = useState(false);
    const [search, setSearch] = useState("");

    function toggleTheme() {
        setDarkMode(prev => !prev);
    }

    async function addNote(title, content) {
        try {
            await createNote({
                title,
                content,
                color: "#ffffff",
                tags: []
            });

        } catch (error) {
            console.error("Failed to create note:", error);
        }
    }

    function handleEdit(note) {
        setEditNote(note);
        setActiveTab("notes");
    }

    async function handleUpdate(title, content) {
        if (!editNote) return;

        try {
            await updateNote(String(editNote.id), {
                title,
                content
            });

            setEditNote(null);

        } catch (error) {
            console.error("Failed to update note:", error);
        }
    }

    function cancelEdit() {
        setEditNote(null);
    }

    async function handleDelete(id) {
        try {
            await updateNote(String(id), {
                isTrashed: true,
                isPinned: false
            });

            if (editNote?.id === id) {
                setEditNote(null);
            }

        } catch (error) {
            console.error("Failed to move note to trash:", error);
        }
    }

    async function restoreNote(id) {
        try {
            await updateNote(String(id), {
                isTrashed: false
            });

        } catch (error) {
            console.error("Failed to restore note:", error);
        }
    }

    async function permanentDelete(id) {

        try {
            await deleteNote(String(id));

        } catch (error) {
            console.error("Failed to permanently delete note:", error);
        }
    }

    async function togglePin(id) {
        const note = notes.find(note => note.id === id);

        if (!note) return;

        try {
            await updateNote(String(id), {
                isPinned: !note.isPinned
            });

        } catch (error) {
            console.error("Failed to update pin:", error);
        }
    }

    async function changeColor(id, color) {
        try {
            await updateNote(String(id), {
                color
            });

        } catch (error) {
            console.error("Failed to change color:", error);
        }
    }

    async function handleArchive(id) {
        try {
            await toggleArchive(String(id));

        } catch (error) {
            console.error("Failed to archive note:", error);
        }
    }

    const activeNotes = notes.filter(
        note => !note.isTrashed && !note.archived
    );

    const archivedNotes = notes.filter(
        note => note.archived && !note.isTrashed
    );

    const trashedNotes = notes.filter(
        note => note.isTrashed
    );

    const sortedNotes = [...activeNotes].sort(
        (a, b) => Number(b.isPinned) - Number(a.isPinned)
    );

    const filteredNotes = searchNotes(search).filter(
        note => !note.isTrashed && !note.archived
    );

    const sortedFilteredNotes = [...filteredNotes].sort(
        (a, b) => Number(b.isPinned) - Number(a.isPinned)
    );

    return (

        <div className={darkMode ? "app dark" : "app light"}>

            <aside className="sidebar">

                <h2>My Notes Collection</h2>

                <nav className="tabs">

                    <button
                        className={activeTab === "notes" ? "tab active" : "tab"}
                        onClick={() => setActiveTab("notes")}
                    >
                        Notes: {activeNotes.length}
                    </button>

                    <button
                        className={activeTab === "archive" ? "tab active" : "tab"}
                        onClick={() => setActiveTab("archive")}
                    >
                        Archive: {archivedNotes.length}
                    </button>

                    <button
                        className={activeTab === "trash" ? "tab active" : "tab"}
                        onClick={() => setActiveTab("trash")}
                    >
                        Trash: {trashedNotes.length}
                    </button>

                </nav>

                <button
                    className="theme-btn"
                    onClick={toggleTheme}
                >
                    {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
                </button>

            </aside>

            <main className="main-content">

                {loading && (
                    <div className="loading">
                        <div className="spinner"></div>
                        Loading...
                    </div>
                )}

                {error && (
                    <p className="error">
                        {error}
                    </p>
                )}

                {activeTab === "notes" && (

                    <div className="notes-section">

                        <NoteForm
                            addNote={addNote}
                            editNote={editNote}
                            updateNote={handleUpdate}
                            cancelEdit={cancelEdit}
                        />

                        <input
                            className="search-input"
                            type="text"
                            placeholder="Search notes..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                        {!loading && (
                            <NoteList
                                notes={search ? sortedFilteredNotes : sortedNotes}
                                handleEdit={handleEdit}
                                deleteNote={handleDelete}
                                togglePin={togglePin}
                                changeColor={changeColor}
                                toggleArchive={handleArchive}
                            />
                        )}

                    </div>

                )}

                {activeTab === "archive" && (

                    <NoteList
                        notes={archivedNotes}
                        handleEdit={handleEdit}
                        deleteNote={handleDelete}
                        togglePin={togglePin}
                        changeColor={changeColor}
                        toggleArchive={handleArchive}
                    />

                )}

                {activeTab === "trash" && (

                    <Trash
                        notes={trashedNotes}
                        restoreNote={restoreNote}
                        permanentDelete={permanentDelete}
                    />

                )}

            </main>

        </div>
    );
}

export default App;
