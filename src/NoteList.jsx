import NoteCard from "./NoteCard";

function NoteList({
    notes,
    handleEdit,
    deleteNote,
    togglePin,
    changeColor,
    toggleArchive
}) {

    return (

        <div className="notes-grid">

            {notes.length === 0 ? (

                <p className="empty-message">
                    No notes found
                </p>

            ) : (

                notes.map(note => (

                    <NoteCard
                        key={note.id}
                        note={note}
                        handleEdit={handleEdit}
                        deleteNote={deleteNote}
                        togglePin={togglePin}
                        changeColor={changeColor}
                        toggleArchive={toggleArchive}
                    />

                ))

            )}

        </div>
    );
}

export default NoteList;