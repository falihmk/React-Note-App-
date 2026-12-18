function NoteCard({
    note,
    handleEdit,
    deleteNote,
    togglePin,
    changeColor,
    toggleArchive
}) {

    const colors = [
        "#ffffff",
        "#eecd17",
        "#1bd437",
        "#076ff7",
        "#ee0a30",
        "#97f50b",
        "#06daf2"
    ];

    return (

        <div
            className="note-card"
            style={{ backgroundColor: note.color }}
        >

            <div className="note-header">

                <h3>
                    {note.title || "Untitled Note"}
                </h3>

                <button
                    className="pin-btn"
                    onClick={() => togglePin(note.id)}
                >
                    {note.isPinned ? "Unpin" : "Pin"}
                </button>

            </div>

            <p>{note.content}</p>

            <div className="color-options">

                {colors.map(color => (

                    <button
                        key={color}
                        type="button"
                        className={`color-btn ${note.color === color ? "selected" : ""
                            }`}
                        style={{ backgroundColor: color }}
                        title={color}
                        onClick={() => changeColor(note.id, color)}
                    />

                ))}

            </div>

            <div className="note-actions">

                <button
                    className="edit-btn"
                    onClick={() => handleEdit(note)}
                >
                    Edit
                </button>

                <button
                    className="delete-btn"
                    onClick={() => deleteNote(note.id)}
                >
                    Delete
                </button>

                <button
                    className="archive-btn"
                    onClick={() => toggleArchive(note.id)}
                >
                    {note.archived ? "Unarchive" : "Archive"}
                </button>

            </div>

        </div>
    );
}

export default NoteCard;