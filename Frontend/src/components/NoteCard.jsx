function NoteCard({note}) {

    return (
        <>
            <h3>{note.title}</h3>
            <p>{note.content}</p>
            <small>{note.createdAt}</small>
            <small>{note.updatedAt}</small>
        </>
    );
}

export default NoteCard;